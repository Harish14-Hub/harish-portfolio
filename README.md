# Harish P — Next.js Portfolio

A deckerj.com-inspired portfolio built with Next.js (App Router), Framer Motion and Lucide icons.
All content comes from Harish's AI / ML / Forward Deployed Engineer resumes; the portrait is `public/harish.jpg`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Deploy

Push this folder to GitHub and import it in Vercel or Netlify (framework preset: Next.js, no extra config needed).
The three resume PDFs in `public/resumes/` are downloadable from the site.

## Edit content

Everything lives in `app/page.js` (sections, projects, experience, skills desk) and `app/globals.css` (design system).
Replace `public/harish.jpg` to change the portrait; replace the PDFs in `public/resumes/` to update resumes.

## Sections (mapped from the reference)

1. Three-pill nav — HP logo, center Process/Growth/AI/Work/Play/Contact, email + blue Copy button
2. Hero — centered black/grey headline, stipple face portrait (public/harish-stipple.png) with scroll parallax, handwritten note + arrow, "Hi, I'm Harish" speech bubble, faint floating words
3. Many hats — lavender section, Listen/Think/Build/Ship/Measure steps, draggable sticky-note requests window
5. AI end to end — animated six-stage funnel + four process cards (blue section)
6. AI canvas — dark bento: RAG pipeline, multi-agent, terminal, press-and-hold motion field, context bar
7. Selected work — filterable project cards with layout animation
8. Experience — sticky stacking cards
9. Desk — Skills/Apps icon grid with numbered labels + 32 gap badges, Auto layout toggle, mess pile of tags, vacuum "Click to clean up", polaroid photo, per-skill click comments
10. Proof — honours + three resume downloads
11. Footer — copy email, LinkedIn/GitHub, Tiruppur/Dubai/London clocks, giant outline name

## v3 — video-faithful scroll sequences
- Hero: cap lifts off on scroll, "That's me. Here's how I work.", statement with listen/think/ship pills
- Many hats: scroll-driven Listen → Think → Build → Ship → Measure, dashboard reveal, PR merge card, metrics on notes
- Growth: funnel line + 4 process cards; AI canvas: phone mock, .NET/Git tabs, hold-to-ship
- Desk: real skill logos (app/skill-logos.js, self-hosted), click a skill and its comment erupts like volcano debris and piles at the bottom; vacuum cleans it
- Apps tab: image space only — drop images in public/apps/ (tvpay.png, jumco.png, mahan-holidays.png, venubill.png, open-air.png, textile-erp.png, relax-ai.png, healthcare-ai.png) and list them in public/apps/manifest.json
- Footer: blue clock cards (Tiruppur home base, Dubai, London, New York) + giant name

## v4 — photo + honours fixes
- Hero: no hat, background-removed photo (public/harish-cutout.png — replace this file anytime to swap the photo), raised higher, skill tags splash out from behind the photo on load
- Footer: no hat, just "Harish"
- Desk: gap badges now count 1, 2, 3... in line; mess pile tags are coloured (were white-on-white)
- Honours: 20+ hackathons, 50+ paper presentations, 10+ international conferences in blue
- Onsite-ready copy in hero + footer; hold-to-ship console error fixed

## v5 — technical splash tags + toggle slide
- Splash tags are technical comments only: git commit, GitHub, Docker, CI/CD, REST API, SQL Server, LangChain, RAG +40% (no project names)
- Scroll panna tags fade aagidum; "That's me" phase-la photo mattum dhaan irukkum
- Skills/Apps toggle black pill slide aagum; photo polaroid-um switch-ku nagarum

## v6 — vacuum suck, clean apps, orbit words
- Click to clean up: scattered debris + mess tags fly into the vacuum nozzle one by one and disappear
- Skill debris: comment + technical tags only, no skill-name/Harish tags; comment wraps in a smaller tag
- Apps tab: no public/apps text or filenames shown — just image space + name
- Hero: faint technical words (npm run ship, git push, SELECT *, avg(), 200 OK...) continuously orbit around the photo

## v7 — drift words, growth graph, cursor dots, hub lines, debris bottom
- Hero words no longer orbit: faint technical words drift sideways across both sides like the reference
- Growth graph: blue "fixed" line + grey dashed "leaky" line, gradient fill, red "people drop off here" pill, stages highlight one by one in a cycle
- Hold-to-ship dot field reacts to the cursor (dots grow + turn blue near it)
- Hub diagram: dotted connector lines from every pill into the hub
- Skill debris now falls all the way to the board bottom and piles there

## v8 — auto-cycling frame tabs
- Design → Code → Ship → Approved tabs change one by one automatically every ~1.9s, loop forever
- Hover on tabs pauses; clicking a tab jumps there and restarts the cycle

## v9 — marker highlights + English desk text + one resume
- Scrolling to a heading sweeps a yellow marker highlight over the marked words only:
  "Many hats," / "end." / "my new canvas." / "stacked." / "achievements"
- "Proof, on paper." — paper gets a blue highlight
- Project name words highlighted blue / yellow / green in rotation (name only, subtitle plain)
- Desk text fully English; only one resume card (AI Engineer) in Proof section

## v10 — more marked highlights + centered resume
- Marker sweep also on: hero "products," / "That's me." / Neurozenith / production. /
  Selected "work." / "Every"thing / Computer Vision Intern (yellow)
- "AI Engineer" card — Engineer highlighted blue
- Single resume card vertically centered beside Honours

## v11 — Engineer colours swapped
- Full Stack AI Engineer (yellow card): "Engineer" blue highlight
- AI Engineer (blue card): "Engineer" yellow highlight

## v12 — slower highlight sweep
- Marker highlight now sweeps over ~2.2s (was 0.85s), gentler ease

## v13 — statement highlights trigger on scroll
- Neurozenith / production. (and That's me.) highlights now wait until their
  hero phase actually scrolls into view, then sweep slowly — previously they
  finished hidden behind the sticky hero opacity

## v14 — leaky line red dotted
- Growth chart lower (leaky) line is now a red dotted line, label red too

## v15 — leaky line exactly like reference
- Grey dashed leaky line (not red), red drop-off dot on the curve with halo,
  red dashed connector from the pill to the dot

## v16 — drop-off pill text highlighted
- "people drop off here" gets the slow yellow marker highlight inside the red pill

## v17 — app images appear automatically
- Drop tvpay.png etc into public/apps/ and it shows in the Apps tab.
  No manifest.json edit needed anymore. Wide logos fit inside the frame.

## v18 — dummy letter logos for apps
- Each app shows a coloured tile with its first letter (T/J/M/V/O/T/R/H)
  until a real image is dropped into public/apps/, which replaces it.

## v19 — Many hats section smaller
- Heading, steps, sticky notes and dashboard scaled down so the whole
  section fits one screen.

## v20 — new portfolio URL
- Site moved to harishpalanisamy.netlify.app; metadataBase and all three
  resume PDFs updated with the new URL.
