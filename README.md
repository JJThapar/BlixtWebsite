# Website template

A one-page Next.js (React + TypeScript) website template: dark/light alternating
sections, a scroll-animated hero, services accordion, horizontally scrolling
projects, testimonials, office clocks, news carousel, FAQ and footer.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Make it yours

- **Text, links, images:** almost everything is in `app/content.ts`.
- **Images:** put files in `public/images/` and set the path in `content.ts`
  (for example `image: "/images/team.jpg"`). Empty image fields show a labelled
  placeholder block of the right size.
- **Hero video:** set `hero.video` in `content.ts` (for example `"/video/showreel.mp4"`).
- **Colors and sizes:** design tokens at the top of `app/globals.css`.
- **Logo:** the text wordmark is the `Logo` component in `app/components/bits.tsx`;
  swap it for an `<img>` of your logo.
- **Fonts:** Cabinet Grotesk and Clash Display (free, Fontshare) live in `app/fonts/`;
  the decorative font is Fascinate (free, Google Fonts), set in `app/layout.tsx`.

## Build for production

```bash
npm run build
npm start
```
