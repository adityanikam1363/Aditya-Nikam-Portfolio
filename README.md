# Aditya Nikam — Frontend Developer Portfolio

Personal portfolio website recreated faithfully from the provided Figma Community reference (`#FBF8CC` butter-cream canvas, `#F7F197` lemon-yellow display headings, `#03045E` deep navy typography, `#474306` olive hairline accents, and `Poppins` geometric sans-serif).

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Resend (serverless contact handler at `api/contact.js`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Resend Contact Form Setup
Copy `.env.example` to `.env` (or configure environment variables in Vercel / your hosting provider):
```env
RESEND_API_KEY=re_your_api_key_here
CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
CONTACT_TO_EMAIL=nikama235@gmail.com
```
When deployed on Vercel, `/api/contact.js` automatically handles `POST /api/contact` requests from the Contact form.

## Adding Real Photos / Screenshots
- **Profile Photo (Hero):** Add your portrait to `public/images/profile.jpg` and set `avatarUrl: '/images/profile.jpg'` in `src/data/portfolioData.js`.
- **Project Screenshots:** Add images to `public/images/` and update each project's `image` property in `src/data/portfolioData.js` (e.g. `'/images/smart-bharat.png'`).
