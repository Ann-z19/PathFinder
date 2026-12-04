# PathFinder

PathFinder helps undecided college students find careers worth exploring. Students take a 30-question interest assessment, see careers that match their interests, compare up to three of them, and save the ones they like with personal notes.

**Live site:** https://pathfinder-ann-z19.vercel.app/

Senior project for GIT 480 at Arizona State University, Fall 2026.

![PathFinder home page](docs/images/home.png)

## Features

- **Interest assessment:** 30 questions. Progress is saved in the browser, so students can stop and continue later.
- **Interest profile:** scores for all six RIASEC areas, each with a short explanation.
- **Career matches:** 923 careers ranked by how similar their interest profile is to the student's, with a filter by preparation level.
- **Career details:** tasks, skills, education, job outlook, and salary.
- **Compare:** up to three careers side by side.
- **Shortlist:** signed-in students can save careers and write notes. The list is available on any device.
- **Day and Night Mode:** follows the device setting. The layout works on phones and desktops.

| Career matches | Compare |
| --- | --- |
| ![Career matches with the preparation filter](docs/images/results.png) | ![Three careers side by side](docs/images/compare.png) |

## How matching works

1. Each answer is worth 1 to 5 points. The points are added up for each of the six RIASEC areas.
2. PathFinder compares the student's six scores with each career's six scores using Pearson correlation.
3. The correlation is converted to a percentage: `(r + 1) / 2 × 100`.

The match percentage shows how similar the interests are. It does not predict how well someone would do in a career.

## How the shortlist works

![Shortlist page with two saved careers and a personal note](docs/images/shortlist.png)

1. Students press **Save** on a career card, the details page, or the compare page. Anyone who is not signed in goes to the sign-in page first.
2. On the Shortlist page, they can write a note for each career, such as why it stood out or what to do next. Removing a career asks for confirmation, so a note is not lost by accident.
3. The list is stored with the student's account, so it is there when they sign in on another device.

Each saved career is one row in the Supabase `saved_careers` table, with the career's O*NET code and the note. Row-level security only lets users read and change their own rows.

## Built with

- **Frontend:** React 19, React Router 8, Vite 8, plain CSS with design tokens
- **Backend:** Supabase (Auth, Postgres, Edge Functions)
- **Career data:** O*NET 31.0 Database and O*NET Web Services
- **Hosting:** Vercel

Matching uses O*NET data stored in this repo, so it does not depend on an API. Career details come from O*NET Web Services through the `onet-proxy` Edge Function, which keeps the API key off the browser. If that request fails, the details page shows the basic information from the local data.

## Project structure

```
data-raw/     Original O*NET database files
scripts/      Data build script and matching tests
src/
  components/ Shared parts, such as career cards and the Save button
  context/    Shared state: answers, compare list, sign-in, shortlist
  data/       Questions, RIASEC descriptions, and careers
  lib/        Scoring, matching, and API calls
  pages/      One file per page
  styles/     Design tokens (colors, text sizes, spacing)
supabase/     Database setup and the onet-proxy Edge Function
```

## Known limitations

- Assessment answers stay in one browser. Only the shortlist follows the account.
- There is no password reset yet.
- If saving, editing, or removing a career fails, the page does not show an error message yet.

## Data credits

This site includes information from the [O*NET 31.0 Database](https://www.onetcenter.org/database.html) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA). Used under the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license. O*NET® is a trademark of USDOL/ETA. PathFinder has modified all or some of this information. USDOL/ETA has not approved, endorsed, or tested these modifications.

This site incorporates information from [O*NET Web Services](https://services.onetcenter.org/) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA). O*NET® is a trademark of USDOL/ETA.
