# Français: learn French for TCF Canada (NCLC 7)

A French course for English speakers aiming at **TCF Canada, NCLC 7 (≈ B2)** for Canadian immigration. It combines a structured course like **Busuu**, a reading library like **LingQ**, a **TCF Canada centre** with timed practice in the official formats, accounts that sync across devices, a community that corrects your writing, and an installable phone app. It deploys to Vercel in about 10 minutes.

The app uses no framework and no build step. The front end is plain HTML/CSS/JS. The back end is five small Vercel functions with **zero npm dependencies**, and data is stored in **Supabase** (Postgres).

> **Exam facts (checked December 2026).** For Express Entry, PR and citizenship, IRCC accepts **TCF Canada** or **TEF Canada** for French. DELF/DALF are **not** accepted.
>
> TCF Canada has four parts:
> - **Listening:** 39 MCQ, 35 min, scored /699.
> - **Reading:** 39 MCQ, 60 min, scored /699.
> - **Writing:** 3 tasks in 60 min, scored /20. Word ranges: task 1 60–120, task 2 120–150, task 3 120–180.
> - **Speaking:** 3 tasks in 12 min, scored /20.
>
> Results are valid for 2 years.
>
> **NCLC 7** = listening 458–502, reading 453–498, writing 10–11, speaking 10–11.
>
> Always re-check on canada.ca and france-education-international.fr before booking.

---

## What's inside

**Course (Busuu-style), paced for solid foundations**
- 69 lessons in 8 stages:
  - **Start here**
  - **Sounds & spelling**, a full pronunciation stage before grammar
  - **A1 First steps**, **A1 Everyday life**
  - **A2 Getting around**
  - **B1 Independent**
  - **B2 Confident**
  - **TCF Canada method**
- 666 practice questions in total.
- The sequence follows the *L'atelier* (Didier) A1–B2 unit order; each lesson shows the matching unit. All explanations, examples, dialogues and exercises are **original**: nothing is copied from the books.
- Each lesson includes:
  - a "like you're five" explanation
  - English-vs-French comparison boxes
  - colour-coded endings, vocabulary and dialogues
  - a practice test with accent-aware checking (it says *almost* when only an accent is missing, and why)
- **Stage checkpoints**: 10 questions from the stage plus 5 review questions from earlier stages.
- **Pace guard**: a gentle warning after 3 new lessons in one day.
- **Verb machine**: conjugates any verb in 14 tenses, negative and reflexive included, with the reasons spelled out. Also articles (le/la/l'/les, du/de la/des, de after negation), adjective endings and numbers (France/Belgium/Switzerland).
- **🍁 Canada notes** (toggle): Québec words, usage and pronunciation where they differ, plus a "French in Canada" page.
- **Accent switch**: France or Canadian French voice, if the device has one.
- **Placement test**, **study plan**, **Today dashboard**, **smart review** (spaced repetition), **Fix my mistakes**, **flashcards**, **word drops** (27 topics), **speaking practice**, **community corrections** (14 prompts, including TCF tasks), **weekly league** and **level tests with printable certificates**. The certificates are practice only and say clearly that they are not valid for IRCC.

**TCF Canada centre** (`#tcf`)
- **Format guide** and an **NCLC calculator**: enter your scores to see the NCLC level for each skill and the gap to NCLC 7.
- **Listening**: 22 original recordings from A1 to C1, read by the device voice.
  - Exam mode plays each recording once; practice mode allows replays.
  - Transcripts and explanations are shown after you answer.
- **Reading**: 18 texts from notices to opinion pieces, ordered by difficulty as in the exam.
- **Writing trainer**: the 3 tasks with 20 prompts, a timer, and a live word counter using the TCF rule (a word is anything between two spaces).
  - It warns when you are outside the range, which can lead to "A1 non atteint".
  - After writing you get a checklist and a model answer for each task type.
- **Speaking trainer**: the 3 tasks with the official timings.
  - Task 2 has a 2-minute preparation timer and role cards; task 3 reads the question aloud.
  - You can record yourself and listen back with a checklist.
- **Mini mock**: timed listening + reading with an estimated CEFR level. It is clearly marked as not a TCF score.

**Library (LingQ-style)**: 12 graded stories (A1–B2) plus your own imported texts.
- Every word has a status: new → learning 1–4 → known.
- Tap a word for its meaning, the verb form explained (*allions* → **aller**, imparfait, nous), your note, and links to WordReference / Wiktionary.

**Dictionary**: 5,809 French lemmas and 9,200 inflected forms, searchable in French (accents optional) or English.

**Guest mode**: without a server (opened as a file, offline, or in a preview) everything still works and is saved on the device. When the learner signs in, device progress is merged into the account.

---

## Deploy to Vercel, step by step

You need free accounts on **GitHub** and **Vercel**. Vercel creates the Supabase database for you.

### 1. Put the files on GitHub
If the `francais` repository already holds these files, skip to step 2. Otherwise:
1. On **github.com** click **+** → **New repository**, name it `francais`, click **Create repository**.
2. Click **"uploading an existing file"**, unzip `francais.zip` and drag in **everything inside** the `francais` folder (including `api`, `css`, `js`, `icons`, `supabase`). Click **Commit changes**.
   - `index.html` and the `api` folder must be at the top level of the repository.

### 2. Create the Vercel project
1. On **vercel.com** → **Add New… → Project** → pick the `francais` repository → **Import**.
2. Framework preset: **Other**. Leave Build Command and Output Directory **empty**. Click **Deploy**.
3. The site goes live in guest mode. Steps 3–5 turn on accounts.

### 3. Add the database (Supabase)
1. In the Vercel project open **Storage** → **Create Database** → **Supabase**.
2. Pick the free plan and a region near you, and **connect it to the `francais` project**.
3. Vercel adds `SUPABASE_URL` and the secret key (`SUPABASE_SECRET_KEY`, or `SUPABASE_SERVICE_ROLE_KEY` on older projects) automatically.
4. Create the tables: **Open in Supabase** → **SQL Editor** → **New query**, paste all of [`supabase/schema.sql`](supabase/schema.sql), press **Run**. You should see "Success. No rows returned". It is safe to run again.
   - The tables are prefixed `fr_`, so the same Supabase project can also host the Кыргызча (`kg_`) app.

### 4. Add the session secret
Go to **Settings → Environment Variables** and add `SESSION_SECRET` = a random string of **at least 32 characters** (`openssl rand -base64 48`).

### 5. Redeploy
**Deployments** → latest → **⋯** → **Redeploy** (settings only apply to new deployments).

### 6. Try it
Open your URL → **Sign in → Create account**. On a phone, choose **Add to Home Screen** to install it.

**If something's wrong**, the app tells you:
- "Database not connected" → step 3 wasn't connected to this project, or you didn't redeploy.
- "The database tables are missing" → run `supabase/schema.sql` (step 3.4).
- "SESSION_SECRET is missing" → step 4, then redeploy.

---

## Run it on your computer

```bash
cd francais
node dev-server.js        # Node 18+; open http://localhost:3000 (guest mode)
SUPABASE_URL=https://xxxx.supabase.co SUPABASE_SECRET_KEY=sb_secret_xxx node dev-server.js   # with accounts
npm test                  # verb engine tests + content checks
```

---

## How it's built

```
francais/
├── index.html, favicon.svg, manifest.webmanifest, sw.js, icons/   app shell + PWA
├── css/style.css                 design system
├── js/
│   ├── fr.js                     French engine: conjugation (14 tenses), articles, agreement, numbers,
│   │                             elision, h aspiré, accent-aware answer checking, speech (fr-FR / fr-CA)
│   ├── app.js                    router, lessons, quizzes, checkpoints, verb machine, plugin API (window.APP)
│   ├── tcf.js                    TCF Canada centre: NCLC calculator, CO/CE practice, writing & speaking trainers, mock
│   ├── cloud.js                  accounts, sync/merge, league XP, account page, install prompt
│   ├── reader.js                 library, word statuses, lemmatizer, imports
│   ├── learn.js                  dashboard, plan, placement, review, speaking, community, certificates
│   ├── drops.js                  word drops
│   ├── dictionary.js             searchable dictionary
│   └── data/                     course-*.js, sounds, readers, canada, tcf-data, drops, core-words, lexicon
├── api/                          Vercel functions (Node, no dependencies): auth, state, texts, community, leaderboard
├── supabase/schema.sql           tables + SQL functions (fr_ prefix)
├── data-src/                     tests, content checker, lexicon builder (not deployed)
└── dev-server.js, vercel.json, package.json
```

**Data**: Supabase tables `fr_users`, `fr_progress`, `fr_texts`, `fr_posts`, `fr_corrections`, `fr_xp`…. The browser never talks to Supabase directly; only the server functions do, using the secret key. Row Level Security is on.

**Security**:
- Passwords are hashed with scrypt.
- Sessions use signed HttpOnly SameSite cookies (`fr_s`).
- Writes require a CSRF header.
- Requests are rate-limited.
- All user text is escaped.
- Posts with 3 reports are hidden.
- Deleting an account deletes its data.

**Known limits**:
- No password-reset emails.
- Audio uses the device's built-in voices; quality varies, so see "About the audio" in the app.
- Listening practice is synthetic speech, which is clearer than real recordings, so also train with real audio (TV5MONDE, Radio-Canada OHdio, RFI Français facile).

## Editing content
Lessons are plain objects in `js/data/course-*.js`.
- `[[texte]]` marks French (tap to hear).
- `|` splits a word into coloured pieces (`parl|ons`).
- In multiple-choice questions the **first option is the correct one** (shuffled on screen).
- TCF items are in `js/data/tcf-data.js`; `o[0]` is the correct answer there too.

After editing, run `npm test` and bump `CACHE` in `sw.js` so installed apps fetch the new files.

## Sources and credits
- **Course sequence**: *L'atelier* A1, A2, B1, B2 (Éditions Didier), used only for the order of topics and grammar points. No text, exercises, audio or images from the books are reproduced. Use the books alongside the app.
- **Dictionary**: English Wiktionary French entries, CC BY-SA 3.0 (via kaikki.org/wiktextract and [Vuizur/Wiktionary-Dictionaries](https://github.com/Vuizur/Wiktionary-Dictionaries)). Frequency ranking: OpenSubtitles 2018 via [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords), CC BY-SA 4.0. `js/data/lexicon.js` is shared under CC BY-SA 3.0.
- **TCF format and NCLC table**: France Éducation international and IRCC (canada.ca).
- All lessons, stories, TCF practice items and model answers are original.
