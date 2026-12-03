# Akhil Nishtala · Portfolio

Product designer portfolio, built with React 19, Vite and Tailwind CSS 4.

## Run it locally

Needs Node 22 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build into dist/
npm run preview  # serve that build locally
npm run lint     # check the code
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. On vercel.com: **Add New → Project → Import** this repo.
3. Vercel detects Vite. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Every push to `main` redeploys automatically.

Case studies live at real URLs (`/work/planck`). `npm run build` pre-renders each one to `dist/work/<slug>.html` with its own title, description, share image and structured data, plus `sitemap.xml`; `vercel.json` turns on clean URLs. SEO text lives in `src/seo/site.js`, and the site address is `SITE_URL` there.

## Where to edit things

| What | Where |
|---|---|
| Projects, experience, tools | `src/data/portfolio.js` |
| Case studies (one file each) | `src/case-studies/*.js` |
| Home page result numbers | Picked from the case studies in `src/case-studies/highlights.js` |
| Hero reviewer comments | `REVIEWERS` in `src/sections/HeroSection.jsx` |
| Footer comment thread | `THREAD` in `src/sections/ContactSection.jsx` |
| Sticky-note jokes | `src/App.jsx` |
| Scroll counter lines and faces | `QUIPS` in `src/components/ScrollMeter.jsx` |
| Arcade games, verdicts and roasts | `src/games/` |
| Colours and fonts | `src/index.css` |

## Tailored links

Add `?for=CompanyName` to the site link, e.g. `https://your-site.vercel.app/?for=Razorpay`.
The hero greets that team by name and the reviewer cursors become their recruiter, design lead and hiring manager.

## Live visitors (optional)

Everyone on the site gets a funny tech-job alias like "Caffeinated DevOps". Other visitors' cursors appear (five at most), new arrivals pop up bottom right, and a "here now" pill lists who's reading what. Phones see the list and popups but not cursors. It runs on Supabase Realtime's free plan, and stores nothing.

**Set up once (about 5 minutes):**

1. Create a free project at [supabase.com](https://supabase.com).
2. In the project, open **SQL Editor**, paste this and click **Run**. It creates one tiny row the site reads on each visit, which stops Supabase pausing the project for inactivity:
   ```sql
   create table public.heartbeat (id int primary key);
   insert into public.heartbeat values (1);
   alter table public.heartbeat enable row level security;
   create policy "Anyone can read the heartbeat" on public.heartbeat for select using (true);
   ```
3. Open **Project Settings → API Keys** and copy the **Project URL** and the **publishable key** (`sb_publishable_…`; an older `anon` key works too). Never use the secret or service_role key.
4. In Vercel: **Project → Settings → Environment Variables**, add:
   - `SUPABASE_URL` = the Project URL (find it in the browser address bar: `supabase.com/dashboard/project/<id>` → `https://<id>.supabase.co`)
   - `SUPABASE_PUBLISHABLE_KEY` = the publishable key

   The `VITE_` versions of these names work too. Only these two names are passed to the browser.
5. **Redeploy** (Deployments → ⋯ → Redeploy). Open the site in two browsers to see it work.

For local development, copy `.env.example` to `.env.local` and fill in the same two values. Without them, `npm run dev` still demos the feature between your own browser tabs.

**Limits:** the free plan allows 200 people connected at once and 100 messages a second. Cursors send about 3 updates a second, and slow down automatically as more people join. If Supabase is ever unreachable or paused, the site works exactly as before, minus the cursors.

To rename the aliases, edit `src/presence/names.js`.

## Case study drafts

Set `draft: true` at the top of a case study file to show "Confirm" markers on anything reconstructed, plus notes on what to add. Set it back to `false` before publishing.
