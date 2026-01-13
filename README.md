## Hope Chirwa — Next.js Site

This repository was converted into a minimal Next.js app. The original static
site has been migrated into `pages/` and assets copied to `public/`.

Files of interest:

- `pages/` — Next.js pages (home at `/`).
- `components/` — small React components (Header, ServiceCard, ContactForm).
- `styles/globals.css` — global styles (migrated from `styles.css`).
- `public/images/logo.svg` — site logo.
- `public/cv/Hope-Chirwa-CV.html` — original CV file.

Quick start:

```bash
npm install
npm run dev
```

Notes:

- Update the Formspree action in `components/ContactForm.js` with your form ID.
- You can keep or remove `index.html` — Next.js will serve `/` from `pages/index.js`.

Contact:

- Email: chirwahope00@gmail.com
- Phones: 0982441133, 0884969208


