# Medure website (English + Arabic)

Static, multi-page bilingual website for **Medure Rehabilitation Centre, Kottakkal**: rehabilitation, Ayurveda, physiotherapy and dental.
Plain HTML and CSS, with no build step and no framework. It can be hosted anywhere: GitHub Pages, Netlify, Vercel, cPanel/Apache or Hostinger.

## Pages

| English | Arabic (RTL) | Page |
|---|---|---|
| `/` | `/ar/` | Home |
| `/rehabilitation/` | `/ar/rehabilitation/` | Rehabilitation centre (lead service) |
| `/ayurveda/` | `/ar/ayurveda/` | Ayurveda & Panchakarma, full therapy list |
| `/physiotherapy/` | `/ar/physiotherapy/` | Physiotherapy |
| `/dental/` | `/ar/dental/` | Dental clinic |
| `/packages/` | `/ar/packages/` | Recharge packages for GCC patients (Fly to Heal, Tabibi Ya Habibi) |
| `/doctors/` | `/ar/doctors/` | Doctors |
| `/stay/` | `/ar/stay/` | Rooms & stay |
| `/contact/` | `/ar/contact/` | Contact, booking form, FAQ |

Every page links to its twin in the other language (the "EN | العربية" switch in the top bar and the link in the footer).

## Folder structure

```
index.html              English home
<page>/index.html       English inner pages
ar/index.html           Arabic home
ar/<page>/index.html    Arabic inner pages
assets/css/site.css     Shared styles
assets/img/             Logos, photos, doctor portraits, favicon
sitemap.xml             All 18 URLs with en/ar hreflang pairs
robots.txt
.htaccess               301 redirects from the old site's pages (Apache hosting only)
```

## Preview in VS Code

Links are folder-style (`rehabilitation/`), so open the site through a local server, not by double-clicking the file:

1. Open this folder in VS Code.
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**.

Or, from a terminal in this folder, run `python3 -m http.server 8000` and open http://localhost:8000.

## Push to GitHub

```bash
git init
git add .
git commit -m "Medure bilingual website v1"
git branch -M main
git remote add origin https://github.com/<your-account>/medure-website.git
git push -u origin main
```

To host on **GitHub Pages**, go to the repo's Settings, then Pages, then Deploy from branch, and pick `main` / root. Then add the custom domain `medurehospital.com`.

## Before going live: replace these placeholders

Search the project (Ctrl+Shift+F) for `[` and `REPLACE_`:

| Placeholder | Where |
|---|---|
| `[OPENING HOURS]` | Top bar, all pages |
| `[REVIEW COUNT]`, `REPLACE_WITH_REVIEW_COUNT` | Hero rating and schema (the rating is 4.8) |
| `[QUALIFICATION]`, `[REG NO]` | Doctor cards (needed under medical advertising rules) |
| `[OMR] / [AED]` | Recharge package prices |
| `[AIRPORT PICK-UP]`, `[AIRPORT PICK-UP DETAILS]`, `[DISTANCE]` | Packages, FAQ |
| `[RESPONSE TIME]` | Contact section |
| `[ROOM FEATURES]`, `[WI-FI / PARKING / LAUNDRY: confirm]` | Stay page |
| `[PAYMENT METHODS]`, `[CONFIRM: medical visa …]` | Packages FAQ |
| `[ADD TEAM PHOTOS AND NAMES]` | Doctors page |
| `REPLACE_WITH_FORM_ENDPOINT` | Booking form `action`. Use Formspree, Netlify Forms, Google Apps Script or your own backend |
| "Doctor photo" / "Google Map embed" boxes | Add Dr Amrutha's photo and the Google Maps `<iframe>` (Contact page) |

Also replace the stock dental and physiotherapy photos (`dental-clinic.jpg`, `physiotherapy-rehab.jpg`) with real ones from the clinic.

## SEO already in place

- A unique `<title>` and meta description on each page (Kottakkal plus service keywords, in both languages).
- `canonical` and `hreflang` (en, ar, x-default) on every page, plus `sitemap.xml` with language pairs.
- JSON-LD: MedicalClinic/Hospital with address, geo and the 4.8 rating on every page; BreadcrumbList on inner pages; FAQPage where there is an FAQ.
- Open Graph tags for WhatsApp and Facebook sharing.
- Descriptive alt text on all images; lazy loading below the fold.
- A sticky WhatsApp + Call bar on mobile.

After launch: submit `sitemap.xml` in Google Search Console, link the site from the Google Business Profile, and add GA4 events for WhatsApp, call and form clicks (see the SEO spec board in the design canvas).

## Brand

Navy `#000d44`, lime `#96fa04`, white. The fonts are Nunito (English) and Noto Kufi Arabic (Arabic), both from Google Fonts.
