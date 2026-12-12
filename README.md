# Clotilde Torregrossa

Personal site for Clotilde Torregrossa, Lecturer in Aesthetics at Uppsala University. The pages are a small static site. The words live in YAML files, so the text can be changed without touching the layout.

There is no cookie banner and no analytics. The fonts and the portrait are part of the site. Nothing is loaded from Google or anyone else.

## Preview it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:8080

`npm run build` writes the finished site into the `_site` folder and checks that the pages, PDFs, and old-address redirects are in place.

## Where the text lives

| What you want to change | File |
|---|---|
| About page, name, emails, menu, portrait | `src/_data/site.yml` |
| Research, publications, talks, thesis | `src/_data/research.yml` |
| Teaching and supervision | `src/_data/teaching.yml` |
| Service, grants, memberships | `src/_data/service.yml` |
| CV page wording | `src/_data/cv.yml` |
| Portrait | `src/assets/images/portrait.jpg` |
| CV download and paper PDFs | `src/assets/files/` |

Each of those YAML files starts with notes. The notes are for you. They are not published.

The portrait is slightly desaturated, which is the design that was chosen. In `site.yml`, set `portrait_grayscale` to `false` for full colour. A new photo replaces `portrait.jpg`, or you upload one in Pages CMS and the About form points at it.

## Edit in the browser with Pages CMS

Pages CMS works with GitHub. This copy of the site has to be on GitHub before that, and before Netlify can rebuild it on every save. [Pages CMS](https://pagescms.org) does not connect to other forges.

1. Create an empty GitHub repository, for example `clotilde-torregrossa`.
2. Push this project to it. From the project folder, with your GitHub address in place of the example:

   ```bash
   git remote add github https://github.com/YOUR-ACCOUNT/clotilde-torregrossa.git
   git push -u github HEAD:main
   ```

   That puts the current branch onto `main` on GitHub, which is the branch Netlify should build.
3. Go to [pagescms.org](https://pagescms.org) and sign in with GitHub.
4. Add the repository. The file `.pages.yml` tells Pages CMS which forms to show. You should see About, Research, Teaching, Service, and CV.
5. Edit the text, reorder a list, or replace the portrait or a PDF. Save. That save is a commit on GitHub.

Collaborators can be invited by email from Pages CMS, and they do not need a GitHub account. Whoever owns the repository signs in with GitHub.

## Put it on Netlify

Do this after the code is on GitHub. Check the free `something.netlify.app` address before you change the domain.

1. In Netlify, choose **Add new site**, then **Import an existing project**, then GitHub, then this repository.
2. Netlify reads `netlify.toml`. The build command is `npm run build`. The folder it publishes is `_site`. Node 22 is set in that file. You should not have to type those in. If the form is blank, use those values.
3. Deploy, and open the `netlify.app` address. Click through About, Research, Teaching, Service, and CV. Open the CV PDF and one paper PDF. Try a wrong address and confirm you get the “page not found” page.
4. In Netlify, open **Domain management** and add `clotildetorregrossa.com`. Netlify also adds `www`. Set **www.clotildetorregrossa.com** as the primary domain, so the bare domain redirects to www, which is how the address works today.

The first deploy is the time to look. Do not change DNS until that address looks right.

## Point the domain, and leave it registered at IONOS

Keep the domain at IONOS, and keep IONOS as the place that holds the DNS. Do not switch the nameservers over to Netlify. Only the website records change. Mail records stay as they are.

In IONOS: **Domains → clotildetorregrossa.com → DNS**.

| What to do | Type | Host | Value |
|---|---|---|---|
| Change the existing record | A | `@` | `75.2.60.5` |
| Delete | AAAA | `@` | the IONOS address |
| Delete | A | `www` | the IONOS address |
| Delete | AAAA | `www` | the IONOS address |
| Add | CNAME | `www` | the Netlify address, such as `something.netlify.app` |
| Leave these alone | MX and TXT | `@` | whatever is there now |

The AAAA deletions matter. If they stay, some visitors still reach the old site.

Use the exact hostname Netlify shows, without `https://`. In Netlify’s domain screen, `www` should be the primary name.

IONOS usually updates these records within an hour, and sometimes it takes up to a day. After that, check both of these in a browser, on wifi and on a phone:

- `https://www.clotildetorregrossa.com`
- `https://clotildetorregrossa.com` (this one should send you to the www address)

Both should show the new site and a padlock. In Netlify, the domain should say it is verified and HTTPS should be on. If the certificate is still missing after a day, use Netlify’s option to verify DNS or renew HTTPS.

Old links such as `/page-2` and the two leftover template blog posts redirect to the new pages. That is already in `netlify.toml`.

Leave the IONOS website plan running for a few days after DNS changes, in case some visitors still have the old address cached. When you cancel, cancel only the website hosting plan. Do not cancel the whole contract. The contract also holds the domain, and the Scottish Aesthetics Forum domains. After cancelling, check that `clotildetorregrossa.com` is still listed as an active domain, and note when it renews.

## Things to decide

These are written again at the top of the relevant YAML file, in the notes list.

- The portrait is the current one. New photos replace `src/assets/images/portrait.jpg`.
- **Email me** uses the Uppsala address. Gmail is written underneath.
- *What is Creative Resistance?* is work in progress, with no “under review” label. The PDF CV still says under review, and its Inquiry link is a St Andrews library proxy. The website uses the public DOI. Replace `src/assets/files/cv.pdf` after the Word file is updated if the download should match.
- Spring 2027 course names are not listed. They were not in the CV.
- *Hume and the Psychology of Aesthetic Experience* is a 2017 talk, not a current project. It was on the old site as work in progress and is not in the current CV’s project list.
- A few publication years and page numbers are spelled out in the notes on the Research form. The site keeps the years from the CV (and 2024 for Aesthetic Peerhood).
