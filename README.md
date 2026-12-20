# Khairul Islam — portfolio

A responsive, single-page Next.js portfolio with local fonts, project illustrations and a light/dark theme.

## Development

Use Node.js 22 or newer. Run `npm ci` and `npm run dev`, then open http://localhost:3000.

Run `npm run lint` and `npm run build` before publishing. Use `npm start` to preview the production build.

## Updating content

- Edit the introduction, selected projects, experience and contact links in `app/page.tsx`.
- Keep the downloadable résumé at `public/about.pdf`. The old `/about` route redirects to the experience section.
- Keep project illustrations in `public/` and shared styles in `app/globals.css`.
