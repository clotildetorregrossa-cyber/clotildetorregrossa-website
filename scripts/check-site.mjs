import fs from "fs";
import path from "path";

const root = path.resolve("_site");
const errors = [];
const fail = (message) => errors.push(message);

const required = [
  "index.html",
  "drl/index.html",
  "research/index.html",
  "teaching/index.html",
  "cv/index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  "assets/css/style.css",
  "assets/images/portrait.jpg",
  "assets/favicon.svg",
  "assets/fonts/inter-latin-400-normal.woff2",
  "assets/fonts/inter-latin-500-normal.woff2",
  "assets/fonts/inter-latin-600-normal.woff2",
  "assets/files/cv.pdf",
  "assets/files/aesthetic-peerhood-2024.pdf",
  "assets/files/indexing-philosophy-2023.pdf",
  "assets/files/experimental-aesthetics-conceptual-engineering-2022.pdf",
  "assets/files/defence-experimental-philosophy-aesthetics-2020.pdf",
  "assets/files/thesis-remember-the-medium.pdf",
];

for (const rel of required) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    fail(`missing ${rel}`);
    continue;
  }
  if (rel.endsWith(".pdf")) {
    const header = fs.readFileSync(file).subarray(0, 5).toString();
    if (header !== "%PDF-") fail(`${rel} is not a PDF`);
  }
}

const htmlFiles = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    if (fs.statSync(file).isDirectory()) walk(file);
    else if (name.endsWith(".html")) htmlFiles.push(file);
  }
}
walk(root);

const banned = [
  /under review/i,
  /tendstends/i,
  /July 2026/,
  /ezproxy/i,
  /my-first-blog/i,
  /should love blogging/i,
  /cookie/i,
  /18 January 2027/,
  /19 January 2027/,
  /fonts\.googleapis/i,
  /googletagmanager/i,
  /google-analytics/i,
  /<script/i,
  /practical side of the work/i,
  /Sisu is my dog/i,
  /Whisky is something I care about/i,
  /AESTHETICS AND METAPHILOSOPHY/,
  /LECTURER IN AESTHETICS, UPPSALA UNIVERSITY/,
];

const snippets = {
  "index.html": [
    "0000-0001-6125-4432",
    "PhilPeople",
    "portrait.jpg",
    "clotilde.torregrossa@filosofi.uu.se",
    "clotilde.torregrossa@gmail.com",
    "clo@diversityreadinglist.org",
    "DRL email",
    "Hello. I teach and research philosophy",
    "https://www.uu.se/en/contact-and-organisation/staff?query=N25-1159",
    "href=\"/research/\"",
    "since 2017",
    "Sisu",
    "Luvianistas",
    "Uppsala Cathedral",
    "uppsala-cathedral.jpg",
    "hero-conference.jpg",
    "DRL 10th Anniversary Conference, University of Manchester, July 2025",
    "quentin-drl.jpg",
    "sisu-second.jpg",
    "clo-quentin-sisu.jpg",
    "Clotilde, Quentin, and Sisu on a wooden dock by the lake",
    "https://philpeople.org/profiles/quentin-pharr",
    ">DRL</a>",
  ],
  "drl/index.html": [
    "I am the co-director of the DRL with",
    "Jimena Clavel Vázquez",
    "Reading Group Blueprints, publishes research",
    "drl-stacked-logo-tagline-colour-transparent.svg",
    "Supported By",
    "Events and Community",
    "Research on the Discipline",
    "filters-panel.png",
    "drl-poster.png",
    "blueprints-poster.png",
    "Marc Sanders Foundation",
    "Support the DRL",
    "Female Philosophers in African Philosophy",
    ">DRL</a>",
  ],
  "research/index.html": [
    "Bloomsbury",
    "Southern Journal of Philosophy",
    "Inquiry",
    "Philosophy and the Moving Image",
    "What is Creative Resistance?",
    "The Philosophy of Creative Resistance",
    "444–463",
    "387–408",
    "885–907",
    "1027–1041",
    "Remember the Medium",
    "Highlands, Scotland",
    "Iona, Scotland",
    "scotland-coast.jpg",
    "inthemoodforlove.jpg",
    "Still from In the Mood for Love (dir. Wong Kar-wai)",
    "An Introduction to Contemporary Aesthetics",
    "The British Journal of Aesthetics",
    "Cringe, Cliché, and Creative Injustice",
    "Creativity Under Unfreedom",
    "My expertise and interests primarily span four areas:",
    "href=\"/drl/\"",
    "aesthetic peerhood",
    "Experimental Philosophy",
    "Conceptual Engineering",
    "Diversity Reading List in Philosophy",
  ],
  "teaching/index.html": [
    "PY4325",
    "Film and Philosophy",
    "Marxist Aesthetics",
    "Aesthetics and the Climate Crisis",
    "The Politics of Aesthetics",
    "The Philosophy of the Climate Crisis",
    "Aesthetics and Philosophy of Art",
    "Art, Society, and Politics",
    "Introductory and Core Philosophy",
    "Supervision",
    "I supervise undergraduate dissertations (Honours at the University of St Andrews, and B- and C-level at Uppsala University)",
    "I have also served as substitute primary supervisor for a PhD thesis at St Andrews.",
    "While most of my teaching is in aesthetics",
    "Spotlight course",
    "Topics and authors included: aesthetic cognitivism, aesthetic autonomy, and artistic speech; readings from Schellekens, Nguyen, and Dixon.",
    "Dalwhinnie distillery, Scotland",
    "Spring 2026, 2027.",
    ">DRL</a>",
  ],
  "cv/index.html": [
    "cv.pdf",
    "isle-of-skye.jpg",
    "Isle of Skye, Scotland",
    "Download CV (PDF)",
    'href="/assets/files/cv.pdf" target="_blank" rel="noopener noreferrer"',
    ">DRL</a>",
  ],
  "404.html": ["Page not found", ">DRL</a>"],
};

function targetFor(pathname) {
  const local = pathname.replace(/^\//, "");
  if (pathname.endsWith("/")) return path.join(root, local, "index.html");
  return path.join(root, local);
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(root, file);
  for (const pattern of banned) {
    if (pattern.test(html)) fail(`${rel} contains ${pattern}`);
  }
  const links = html.matchAll(/(?:href|src)="([^"]+)"/g);
  for (const match of links) {
    const url = match[1];
    if (
      url.startsWith("mailto:") ||
      url.startsWith("http://") ||
      url.startsWith("https://") ||
      url.startsWith("#") ||
      url.startsWith("data:")
    ) {
      continue;
    }
    const [pathname, hash] = url.split("#");
    if (!pathname) continue;
    const target = targetFor(pathname);
    if (!fs.existsSync(target)) {
      fail(`${rel} links to missing ${url}`);
      continue;
    }
    if (hash && target.endsWith(".html")) {
      const targetHtml = fs.readFileSync(target, "utf8");
      if (!targetHtml.includes(`id="${hash}"`)) fail(`${rel} links to missing #${hash} in ${url}`);
    }
  }
}

const css = fs.readFileSync(path.join(root, "assets/css/style.css"), "utf8");
for (const match of css.matchAll(/url\("([^"]+)"\)/g)) {
  const local = match[1].replace(/^\//, "");
  if (!fs.existsSync(path.join(root, local))) fail(`stylesheet missing ${match[1]}`);
}
if (/fonts\.googleapis|cdn\.jsdelivr|use\.typekit/.test(css)) fail("stylesheet loads a third-party font");

for (const [rel, parts] of Object.entries(snippets)) {
  const html = fs.readFileSync(path.join(root, rel), "utf8");
  for (const part of parts) {
    if (!html.includes(part)) fail(`${rel} is missing “${part}”`);
  }
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(root, file);
  for (const match of html.matchAll(/<a\b[^>]*href="[^"]*cv\.pdf"[^>]*>/g)) {
    const tag = match[0];
    if (!tag.includes('target="_blank"')) fail(`${rel} CV PDF link is missing target="_blank"`);
    if (!tag.includes('rel="noopener noreferrer"')) fail(`${rel} CV PDF link is missing rel="noopener noreferrer"`);
    if (/\sdownload\b/.test(tag)) fail(`${rel} CV PDF link still has a download attribute`);
  }
}

const about = fs.readFileSync(path.join(root, "index.html"), "utf8");
if (about.includes('class="kicker"')) fail("index.html still shows an eyebrow line");
for (const rel of ["research/index.html", "teaching/index.html", "drl/index.html", "cv/index.html", "404.html"]) {
  const html = fs.readFileSync(path.join(root, rel), "utf8");
  if (html.includes('class="kicker"')) fail(`${rel} still shows an eyebrow line`);
}
if (about.includes('class="kind">Since 2017')) fail("index.html still shows Since 2017 above the DRL heading");
const drlHtml = fs.readFileSync(path.join(root, "drl/index.html"), "utf8");
if (drlHtml.includes('class="kind"')) fail("drl/index.html still shows an uppercase eyebrow");
if (drlHtml.includes("which is the role and the date in my CV")) fail("drl/index.html still shows the draft timeline note");
if (drlHtml.includes('class="drl-hero"')) fail("drl/index.html still shows the standalone conference photo");
if (drlHtml.includes('class="timeline"')) fail("drl/index.html still shows the timeline");
if (drlHtml.includes("logo-wide.png")) fail("drl/index.html still shows the old horizontal logo");
const teachingHtml = fs.readFileSync(path.join(root, "teaching/index.html"), "utf8");
if (teachingHtml.includes("Featured course")) fail("teaching/index.html still shows the Featured course eyebrow");
if (teachingHtml.includes("Aesthetics and the environment")) fail("teaching/index.html still shows the environment section");
if (teachingHtml.includes("Metaphilosophy and experimental philosophy")) fail("teaching/index.html still shows the metaphilosophy section");
if (teachingHtml.includes("Students, Tutoring, and Advising")) fail("teaching/index.html still shows the old supervision heading");
if (teachingHtml.includes("Sigrid Lindholm") || teachingHtml.includes("Sam Heffron") || teachingHtml.includes("Director of Tutoring")) fail("teaching/index.html still shows the old supervision details");
if (teachingHtml.includes("Most of my teaching is in aesthetics, from a first undergraduate course")) fail("teaching/index.html still shows the philosophy of art introduction");
if (teachingHtml.includes("Aesthetics is also a way into social and political questions")) fail("teaching/index.html still shows the art, society, and politics introduction");
if (teachingHtml.includes("I have also taught the core undergraduate curriculum")) fail("teaching/index.html still shows the core philosophy introduction");
if (teachingHtml.includes("Students, Tutoring, and Advising") || teachingHtml.includes("developed syllabi")) fail("teaching/index.html still shows the old supervision section");
if (teachingHtml.includes("· Masters") || teachingHtml.includes("· Master<")) fail("teaching/index.html still uses Master or Masters instead of Master's");
const topicCards = teachingHtml.match(/class="t-card has-topics"/g) || [];
if (topicCards.length !== 18) fail(`teaching/index.html has ${topicCards.length} topic overlays, expected 18`);
if (/Marxist Aesthetics[\s\S]{0,400}topic-overlay/.test(teachingHtml)) fail("Marxist Aesthetics should not have a hover overlay yet");
if (/Aesthetics and the Climate Crisis[\s\S]{0,400}topic-overlay/.test(teachingHtml)) fail("Aesthetics and the Climate Crisis should not have a hover overlay yet");
const featuredCard = teachingHtml.match(/<article class="featured">[\s\S]*?<\/article>/);
if (featuredCard && featuredCard[0].includes("topic-overlay")) fail("the spotlight card should not have a hover overlay");
if (about.includes("scotland-coast")) fail("index.html still shows the Scotland coast photo");
if (/<figcaption>\s*Sisu\s*<\/figcaption>/.test(about)) fail("index.html still captions Sisu’s photos");

const researchHtml = fs.readFileSync(path.join(root, "research/index.html"), "utf8");
if (researchHtml.includes("Collaborators")) fail("research/index.html still shows the Collaborators block");
if (researchHtml.includes("Aesthetics and metaphilosophy")) fail("research/index.html still shows the line above the title");

const toml = fs.readFileSync("netlify.toml", "utf8");
const redirects = [
  ["/page-1", "/research/"],
  ["/page-2", "/research/"],
  ["/page-3", "/teaching/"],
  ["/page-4", "/cv/"],
  ["/page-5", "/drl/"],
  ["/service/", "/drl/"],
  ["/my-first-blog-postac72763e", "/"],
  ["/10-reasons-you-should-love-blogging61d91bfd", "/"],
];
for (const [from, to] of redirects) {
  const pattern = new RegExp(`from = "${from}"[\\s\\S]*?to = "${to}"[\\s\\S]*?status = 301`);
  if (!pattern.test(toml)) fail(`missing 301 ${from} → ${to}`);
}
if (!/for = "\/assets\/files\/\*\.pdf"[\s\S]*?Content-Disposition = "inline"/.test(toml)) {
  fail("netlify.toml does not serve PDFs inline");
}
if (/Content-Disposition\s*=\s*"attachment/i.test(toml)) {
  fail("netlify.toml forces a PDF download with Content-Disposition: attachment");
}

if (!fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").includes("https://www.clotildetorregrossa.com/research/")) {
  fail("sitemap is missing the research URL");
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exit(1);
}

console.log(`Site check passed (${htmlFiles.length} HTML pages).`);
