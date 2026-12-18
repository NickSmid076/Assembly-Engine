# Assembly Engine website

Next.js 16 (App Router), React 19, Tailwind 4, MDX.

```bash
npm run dev     # http://localhost:3000
npm run build
npx next start -p 3411 && node tests/check-pages.mjs && node tests/check-forms.mjs && node tests/check-motion.mjs && node tests/check-consent.mjs && node tests/check-nav.mjs && node tests/check-articles.mjs
```

- Copy `.env.example` to `.env.local` for the forms. Without keys they show an error with the email address.
- Contact details, KVK and BTW: `src/lib/site.ts`. Pages still to be written are listed there too.
- Google Analytics and the cookie banner: `src/components/site/cookie-consent.tsx`, ID in `src/lib/site.ts`. It only counts visits on the live domain.
- Articles: add `src/content/insights/<slug>.mdx`, then set `slug` in `src/lib/articles.ts`.
- `src/lib/use-stage.ts` is the clock behind every animated demo.
- `src/lib/polder.ts` builds the 3D homepage landscape with three.js (models in `polder-models.ts`, no image or model files). `polder.worker.ts` renders it off the main thread; `ui/polder.tsx` puts it on screen. Machines without a graphics chip get `public/polder-*.webp`, screenshots of the same scene: retake them when the scene changes. `land`, `millAt` and `millFar` set the composition per section.
- Scroll motion is plain CSS in `globals.css` (`animation-timeline`), without a library. `shared/assembly-story.tsx` is the pinned paper scene, `ui/pin.tsx` holds a section while its steps scroll by, `ui/kinetic.tsx` builds headlines word by word.
