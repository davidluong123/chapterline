# Chapterline

Turns a student's own notes into a map of the module: what to memorise, what to understand, what to just read, and how the chapters connect. No sign-up.

**Try it:** https://chapterline.vercel.app

## Why I'm building this

This started with a problem I have when I'm learning.

I can read everything and study every chapter, and it still doesn't feel connected. Each chapter feels like a different piece, and I'm the one trying to work out how the pieces fit together.

Another summary wouldn't fix that for me. It would only make each piece shorter. What I needed was to see how one chapter leads to the next, and why.

So I'm building Chapterline, the study tool I wish I had. It takes your own notes and links the chapters into one map. It also shows what to memorise, what to understand and what to just read, then quizzes you and tells you what to go back to.

I'm a poly student, and I hope it helps other students who feel the same way. It's still in testing.

## How it works

1. The page (in `public`) reads PDFs, slides, Word files and photos in the student's browser.
2. It sends the text and shrunken photos to the server (`api/map.js`).
3. The server asks an AI model for the map and streams it back.
4. Flashcards and quizzes are made from the map in the browser (`public/study.js`), without using the AI.
5. Finished maps are saved in the student's browser. The site has no database and doesn't store notes.

## Put it online (free, no card)

1. Make a free Cloudflare account. In the dashboard open **Workers AI > Use REST API**. Copy the **Account ID**, then create a **Workers AI API Token** and copy it.
2. In the Vercel project, open **Settings > Environment Variables** and add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` for Production.
3. Deploy, open the link, and make one map to check it works.

The default model, Qwen3.8 27B, makes better maps but only about 5 a day on the free allowance (an estimate). For about 30 simpler maps a day, set `AI_MODEL` to `@cf/google/gemma-4-26b-a4b-it` and update the model name in `public/index.html`.

Stay on Cloudflare's free plan: when the free daily allowance (10,000 neurons when this was written) runs out, map building stops until the next day instead of charging you.

Never put a key in a file you upload, a chat or a screenshot.

**Demo mode:** without keys, visitors can only explore the guide and the example map, and the form says map building opens soon.

**Switching to Claude later:** add `ANTHROPIC_API_KEY` in Vercel and redeploy. It takes over from Cloudflare. Then update the "What happens to my notes?" answer in `public/index.html`, which names the current AI.

The free Vercel plan is for personal, non-commercial projects.

## Settings (environment variables)

| Name | Default | What it does |
|---|---|---|
| `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` | none | Switch on map building with the free AI |
| `ANTHROPIC_API_KEY` | none | Uses Claude instead |
| `AI_MODEL` | `@cf/qwen/qwen3.8-27b`, or `claude-sonnet-5-5` with an Anthropic key | The model that builds maps |
| `MAPS_PER_PERSON_PER_DAY` | 5 | Limit for each internet connection. People on the same school wifi may share it |
| `MAPS_TOTAL_PER_DAY` | 40 | Limit for everyone together |

Days reset at midnight UTC, which is 8am in Singapore.

**The daily limits are approximate** until you connect a Redis store (for example Upstash, from Vercel's Storage tab), because each copy of the server keeps its own count. The code uses the store as soon as it is connected. The AI provider's own limit is the real cap.

## Visitor counts

The page already includes Vercel Web Analytics. Turn it on in the project's Analytics tab.

## Run it on a laptop

Needs Node 22 or later. Without a key it runs in demo mode. To build maps locally, copy `.env.example` to `.env` and add your keys. Then:

    npm install
    npm run dev

`npm test` runs the checks with a stand-in AI, so it costs nothing.

## Credits

PDF reading by pdf.js and slide reading by JSZip. Licences are in `public/lib`.
