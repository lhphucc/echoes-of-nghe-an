# Echoes of Nghệ An

English multimedia feature about how people learn and pass on Ví Giặm at a folk singing club in Nghệ An. The layout is designed for landscape desktop. The main feature and Field notes are static HTML, with local images, fonts, audio and video. There are no production dependencies or environment variables.

## Run

Use Node.js 22 or newer. In this folder:

```sh
npm run dev
```

Open <http://127.0.0.1:5173/>. For the production output, run `npm run build` and then `npm run preview`. Preview runs on <http://127.0.0.1:4173/>.

## Deploy on Vercel

Upload this folder with the [Vercel CLI](https://vercel.com/docs/cli/deploying-from-cli). Open a terminal in this folder and run:

```sh
npx vercel
```

That command creates a preview deployment once you connect your Vercel account and project. Use `npx vercel --prod` when the preview is ready for production. For Git import, set the Root Directory to this folder. The included `vercel.json` sets the build command and `dist` output directory.

## Maintain

- Edit the feature in `public/index.html` and the reporting appendix in `public/field-notes.html`.
- When content changes, update the rendered **Last edited** value, its `datetime` attribute and `article:modified_time` in both HTML pages. Display the time in ICT (UTC+7).
- The reporter’s clips play on demand. To record a practice take, readers need a supported browser, HTTPS or localhost, and microphone permission. The recording lives in the tab unless downloaded. The poll saves one selection per browser.
- Keep the source recordings and production research outside the published folder. Confirm media permissions, translations, reporting credits and the class’s submission platform before public release. Font licenses are in `public/assets/fonts`.
