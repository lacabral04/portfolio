# Lawrence Anthony Cabral · Portfolio

Clean, scan-friendly portfolio built with **React + Vite + Tailwind CSS**, with subtle **Motion** fade-ins
and a light/dark toggle.

## Run it

```bash
npm install      # first time only
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

## Edit the content

All text (projects, certificates, experience, skills, links) lives in **`src/data/content.js`**.
To add a certificate: put its image in `public/certs/` and add one line to `certificates`.

| What | Where |
|---|---|
| Colors (light and dark), buttons, cards, tags | `src/index.css` |
| Page sections | `src/sections/` (Header, Hero, Projects, Certificates, About, Skills, Contact) |
| Reusable pieces | `src/components/` (`Reveal`, `SectionHeading`, `DemoVideo`, `ThemeToggle`, icons) |
| Photo, videos, certificate images, resume PDF | `public/` |
| Link-preview image (LinkedIn, Messenger) | `public/og-image.jpg` |

## Motion and accessibility

- Sections fade in gently once; visitors with **reduce motion** on see them without animation.
- Demo videos play only while on screen; with reduce motion they show play buttons instead.
- The theme follows the device setting until the visitor picks one with the toggle.

## Deploy (Vercel)

1. Push this `site/` folder to a GitHub repo.
2. In Vercel, choose **Add New → Project**, import the repo, keep the Vite defaults, and deploy.
3. After the first deploy, change `og:image` in `index.html` to the full URL
   (e.g. `https://your-site.vercel.app/og-image.jpg`) so link previews show the image.
