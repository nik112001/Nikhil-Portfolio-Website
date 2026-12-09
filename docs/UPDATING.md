# Keeping the portfolio current

All site copy lives in **`app/data/content.ts`**. Every section (sidebar, hero, about,
experience, projects, skills, contact, page title/meta) renders from it, so an update is a
one-file edit. Bump `lastUpdated` at the top of the file whenever you change anything; it
shows in the footer so visitors can see the site is maintained.

## Deployment (check this first)

- The GitHub repo homepage field points to **https://nikhil-portfolio-website-chi.vercel.app** (Vercel).
- GitHub deployment history (Mar 29, 2026): Vercel **Production** deploys came from the old
  `main` branch (the pre-Next.js HTML site). The Next.js migration commit on `master`
  (`aa45a87`) only got a **Preview** deploy. `main` no longer exists on GitHub; `master` is the
  only branch.
- **So the live site may still be the old HTML version.** In Vercel: Project → Settings → Git →
  set *Production Branch* to `master` (or rename `master` to `main` on GitHub), then redeploy.
  After that, every merge to the production branch auto-deploys.
- There are also old `github-pages` deployments from March. If GitHub Pages is still on,
  turn it off (Repo → Settings → Pages) so there is only one public URL.

## What changes, and how often

| What | Trigger / cadence | Where in `content.ts` |
|---|---|---|
| Loop 1 (`hcp-event-tracker`) milestones | Each milestone (spec done, first working flow, demo/readout) — roughly every 1–2 weeks while building | `projects[0]` description + `status` (`In progress` → `Complete`) |
| New portfolio projects (Loop 2, …) | When the repo has a README and something runnable | add to top of `projects` |
| Resume bullets (JPMorgan especially) | Whenever `resume-current.md` changes; at minimum monthly during the search | `experience[].points`, `hero.proof` |
| Resume PDF (hero "Download resume") | Whenever `resume-current.md` changes. Regenerate with `python3 scripts/build_resume.py path/to/resume-current.md public/Nikhil_Kotta_Resume.pdf` (needs `pip install reportlab`) (email only, no phone) | `public/Nikhil_Kotta_Resume.pdf` |
| Certifications | AWS Solutions Architect – Associate exam **Feb 13, 2027** — update the day you pass | `about.cards` (move from "In progress" to "Certification"), `profile.metaDescription`, hero text |
| Skills | When a new tool shows up on the resume *and* in a project repo | `skills` |
| Positioning / status line | When target roles or availability change | `profile.status`, `profile.sidebarRole`, `contact.intro` |
| GitHub activity | Weekly glance; only update cards if a project materially changed | `projects` |

Rule: only put on the site what is already on the resume or visible in a public repo.

## Automation options (lowest effort first)

**(a) Content file + Vercel auto-deploy on push — ~15 min, one time.**
Fix the production branch (above). From then on: edit `content.ts` (even in the GitHub web
editor on a phone), commit, and Vercel deploys in about a minute. Preview URLs on every PR let
you check before merging.

**(b) GitHub API at build time + ISR — ~2–3 hours.**
Fetch `https://api.github.com/users/nik112001/repos` (or pinned repos via GraphQL with a token)
in a server component with `export const revalidate = 86400`, and merge `pushed_at`, description
and a "last commit" date into the project cards. Cards then refresh daily without a commit.
Keep the hand-written description in `content.ts` as the fallback/override so a terse repo
description never replaces the SE/FDE story. Needs a `GITHUB_TOKEN` env var in Vercel to avoid
rate limits.

**(c) Weekly scheduled Claude task that opens a PR — ~30 min to set up.**
A Claude Code scheduled task (e.g. Sundays) that: reads `resume-current.md` from the SE/FDE
Prep project and the READMEs of the public repos, diffs them against `app/data/content.ts`,
and if anything is stale opens a PR on a branch like `content-sync-YYYY-MM-DD` with the
proposed edits and a summary. You approve/merge; Vercel deploys. Requires the Claude GitHub
App to be installed on this repo (currently it is not, which is why pushes from Claude are
refused).

**(d) GitHub Action on a cron — ~1–2 hours.**
A scheduled workflow (`on: schedule: - cron: "0 13 * * 1"`) that hits a Vercel Deploy Hook to
rebuild weekly (pairs with (b)), or runs a script that regenerates project data and commits it.
Mostly useful if you do (b) without ISR.

## Recommended setup

1. Do **(a)** now: point Vercel's production branch at `master`, merge this branch, confirm the
   live URL shows JPMorgan.
2. Add **(c)**: one weekly scheduled task that proposes a PR when the resume or repos drift
   from the site. You stay in control (nothing goes live without your merge), and it covers the
   two things that actually go stale — resume bullets and Loop 1 progress.
3. Personal habit: after each Loop 1 milestone and the Feb 13 exam, spend 5 minutes in
   `content.ts`. Revisit (b) only if you end up with more than ~6 projects.
