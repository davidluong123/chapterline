# Chapterline

Turns a student's own notes into a map of the module: what to memorise, what to understand, what to just read, and how the chapters connect. No sign-up.

## How it works

1. The page (in `public`) reads PDFs, slides, Word files and photos in the student's browser.
2. It sends the text and shrunken photos to the server (`api/map.js`).
3. The server asks Claude for the map and streams it back. The AI key never reaches the page.
4. Finished maps are saved in the student's browser. The site has no database and doesn't store notes.

## Put it online

1. Put this folder in a **private** GitHub repository.
2. In the Claude Console (platform.claude.com), buy a small amount of prepaid credit, keep **auto-reload off**, and create an API key.
3. In Vercel, choose **Add New > Project** and import the repository. Keep the default settings.
4. Before deploying, add an environment variable named `ANTHROPIC_API_KEY` with your key as the value.
5. Deploy, open the link, and make one map to check it works.

Never put the key in a file you upload, a chat or a screenshot. If it leaks, delete it in the Console and make a new one.

**Demo mode:** without `ANTHROPIC_API_KEY` the site still works as a showcase. Visitors can explore the guide and the example map, and the form says map building opens soon. Add the key and redeploy to switch it on.

## Settings (environment variables)

| Name | Default | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | none | Switches on map building |
| `MAPS_PER_PERSON_PER_DAY` | 5 | Limit for each internet connection. People on the same school wifi may share it |
| `MAPS_TOTAL_PER_DAY` | 40 | Limit for everyone together |
| `AI_MODEL` | `claude-sonnet-5-5` | The Claude model that builds maps |

Days reset at midnight UTC, which is 8am in Singapore.

**The daily limits are approximate** until you connect a Redis store (for example Upstash, from Vercel's Storage tab), because each copy of the server keeps its own count. The code uses the store as soon as it is connected. Your prepaid credit with auto-reload off is the real spending cap.

## Visitor counts

The page already includes Vercel Web Analytics. Turn it on in the project's Analytics tab.

## Run it on a laptop

Needs Node 22 or later. Copy `.env.example` to `.env` and add your key, then:

    npm install
    npm run dev

`npm test` runs the checks with a stand-in AI, so it costs nothing.

## Credits

PDF reading by pdf.js and slide reading by JSZip. Licences are in `public/lib`.
