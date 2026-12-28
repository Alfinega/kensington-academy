# Kensington Academy website

A Next.js and TypeScript site for a youth football academy in Kampala. It exports plain HTML, so it runs on Vercel, cPanel or any other host.

```
npm install
npm run dev            # work on it
npm run build          # writes out/
npm run check          # links, headings, labels, contrast
npm run preview        # folds the site into preview/index.html for showing on a phone
npm run check-preview  # drives that single page
npm run launch-check   # lists the stand-ins still to replace, and fails until none are left
```

- **Words and facts:** all in `lib/content.ts`. Items marked `sample: true` draw a "Sample" tag. The tags written directly in the pages come off when the real detail goes in.
- **WhatsApp:** put the academy's number, digits only with the country code, in `site.whatsapp`. The trial form then opens WhatsApp with the message ready. The site stores nothing.
- **Going live:** replace the stand-ins, set `site.preview` to `false`, and put the real crest in `components/art.tsx` (`Badge`) and `app/icon.svg`. While `preview` is `true`, search engines are kept out. With it `false`, the build stops if any stand-in is still on a page.
- **Hosting:** Vercel builds and publishes every push to the branch `alffy`. Only `out/` is served, never `brain/`.
- **Fonts:** Sofia Sans and Sofia Sans Extra Condensed, SIL Open Font License, in `fonts/`.
- **Project records:** start at `brain/README.md`.
