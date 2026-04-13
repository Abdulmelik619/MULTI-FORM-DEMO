This is a simple [Next.js](https://nextjs.org) App Router project with Tailwind CSS and a clean multi-step form.

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the form.

The full experience lives in [`src/app/page.tsx`](src/app/page.tsx). It uses React state to handle the three steps, validation, and the final summary screen.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at these resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - utility-first styling reference.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Notes

- The form is client-side only and does not submit to a backend.
- The final step shows a read-only summary of the entered data.
