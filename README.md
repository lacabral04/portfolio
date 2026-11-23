# Lawrence Anthony Cabral · Portfolio

Sticker-scrapbook portfolio built with **React + Vite + Tailwind CSS**, animated with **Motion**.

## Run it

```bash
npm install      # first time only
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

## Edit the content

All text (projects, lessons, skills, certificates, links) lives in **`src/data/content.js`**.
Change it there; the layout updates automatically.

| What | Where |
|---|---|
| Colors, fonts, sticker/tape/button styles | `src/index.css` (the `@theme` block is the color palette) |
| Page sections | `src/sections/` (Header, Hero, Nex, Learning, Skills, Certificates, Contact) |
| Reusable pieces | `src/components/` (`Sticker`, `Tape`, `SectionHeading`, `DemoVideo`, icons) |
| Photo, videos, screenshots, resume PDF | `public/` |
| Link-preview image (LinkedIn, Messenger) | `public/og-image.jpg` |

## Motion and accessibility

- Stickers "slap on" when they scroll into view and lift on hover.
- Demo videos only play while on screen.
- Visitors with **reduce motion** turned on see everything still, and the videos get play buttons instead of autoplaying.

## Deploy (Vercel)

1. Push this `site/` folder to a GitHub repo.
2. In Vercel, choose **Add New → Project**, import the repo, keep the Vite defaults, and deploy.
3. After the first deploy, change `og:image` in `index.html` to the full URL
   (e.g. `https://your-site.vercel.app/og-image.jpg`) so link previews show the image.
