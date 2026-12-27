# Varsity Africa

Independent Nigeria-first, Africa-wide education guide — admissions, scholarships, JAMB, WAEC & study abroad.
Site: https://varsityafrica.com (not yet deployed)

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
npm run build
```

## Content
Articles are Markdown in `content/posts/` with frontmatter: title, slug, category, description, date, updated, author, tags.
Rule: verify dates/fees/deadlines against official sources before publishing; mark unverified items clearly.

## Deploy (when approved)
1. Create empty private GitHub repo `Voclain1/varsity-africa`, push this folder.
2. Import repo in Vercel, framework Next.js, no env vars required for v1.
3. Add domains varsityafrica.com + www in Vercel; set DNS at Truehost per Vercel instructions.
4. Submit sitemap in Google Search Console / Bing.
