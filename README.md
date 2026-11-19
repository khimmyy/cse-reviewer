# CSE 2026 Practice Test

A practice test for the CSC Career Service Examination (CSE-PPT): 593 questions in 24 sections, written to cover the official exam scope (Verbal, Analytical, Numerical and Clerical Ability, and General Information), plus a timed mock exam for the Professional and Sub-Professional levels.

- **Backend:** Laravel 13 (PHP 8.3+), SQLite by default
- **Frontend:** React 19 + React Router, bundled by Vite

The answer key stays on the server. The React app receives questions without answers and asks the API to grade each choice.

## Setup

```bash
composer setup        # installs packages, creates .env and the SQLite file, loads the questions, builds the front end
```

Or step by step:

```bash
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite      # Windows: type nul > database\database.sqlite
php artisan migrate --seed          # creates the tables and loads all questions
npm install
```

## Run

```bash
composer run dev      # Laravel server + Vite together, then open http://localhost:8000
```

Or in two terminals: `php artisan serve` and `npm run dev`.
For production, run `npm run build` once and serve the app with PHP as usual.

To use MySQL instead of SQLite, set the `DB_*` values in `.env` before `php artisan migrate --seed`.

## Test

```bash
php artisan test                     # back end: API, grading, exam blueprints, rate limits
npm test                             # front end: exam timer, auto-submit, shuffled choices, history (Vitest)
node database/questions/build.mjs    # rebuilds the question bank and checks every computed answer
```

GitHub Actions runs all three, plus `npm run build`, on every pull request (`.github/workflows/ci.yml`). The job also fails if the question sources were changed without committing the rebuilt `questions.json`.

## Features

- **Practice by section**, with instant or batch checking. Progress is saved per browser in localStorage; there are no user accounts.
- **Mock exam** (`/exam`). Item totals and time limits follow CSC Examination Advisory No. 02, s. 2026: Professional, 150 items in 3 hours 10 minutes; Sub-Professional, 145 items in 2 hours 40 minutes (the unscored 20-item personal-data questionnaire is left out). The CSC does not publish how many items come from each subtest, so the split in `config/exam.php` is an estimate.
  - The timer runs from a fixed deadline, so reloading does not reset it. At zero the exam locks and is graded; 80% passes. Screen readers hear the time left at 30, 10, 5 and 1 minute.
  - A question navigator shows answered, blank and flagged items and jumps to any of them; "Next blank" finds the first unanswered item.
  - Choices can be shown in a shuffled order (except error-recognition items, whose letters match the underlined words).
  - Results show the score per part and links to the weakest sections, and can be filtered to wrong and blank items.
  - Past scores and a per-part trend are kept on the start screen.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/sections` | Sections with question counts |
| GET | `/api/sections/{slug}` | One section: directions, passages, questions (no answers) |
| POST | `/api/sections/{slug}/check` | Grade choices. Body: `{"answers": {"<question key>": <choice index>}}` |
| GET | `/api/exams` | Mock exam levels with item counts and time limits |
| GET | `/api/exams/{level}` | A new random exam (`professional` or `subprofessional`), no answers |
| POST | `/api/exams/{level}/grade` | Grade an exam. Body: `{"question_ids": ["<key>", ...], "answers": {"<key>": <choice>}}` |

Questions are identified by a stable key, `<section>-<number>` (for example `synonyms-4`), which does not change when the database is re-seeded. Choice indexes are always the original order, even when the exam shows choices shuffled.

Grading has to reveal the answer, so anyone could collect the answer key by sending every question to the API. For a free practice app this is accepted; the grading endpoints are rate-limited per IP address (check: 120 a minute, exam grading: 10 a minute, new exam: 20 a minute) so it cannot be done quickly.

## Where things are

| Path | What |
| --- | --- |
| `database/questions/build.mjs` | Builds `questions.json` and `review-sheet.md`; checks computed answers |
| `database/questions/more-questions.mjs`, `extra-verbal.mjs`, `extra-other.mjs` | Question sources (correct choice written first) |
| `database/questions/abstract.mjs` | Generates the abstract-reasoning figure questions as SVG |
| `database/data/questions.json` | Built question bank: questions, choices, answers and notes |
| `config/exam.php` | Mock exam blueprints: parts, questions per section, time limits |
| `database/seeders/ReviewerSeeder.php` | Loads `questions.json` into the database |
| `app/Http/Controllers/Api/SectionController.php` | Practice API |
| `app/Http/Controllers/Api/ExamController.php` | Mock exam API |
| `resources/js/` | React app (`app.jsx`, `components/`, `exam/logic.js`, `api.js`, `store.js`) |
| `resources/css/app.css` | Styles |

To change a question or an answer, edit the sources in `database/questions/` (write the correct choice first), then run `node database/questions/build.mjs` and `php artisan db:seed`. Re-seeding replaces all questions but keeps their keys, so saved progress still lines up.

## Deploy

The app needs PHP 8.3+, Composer and Node 22 to build; at runtime only PHP and a database. SQLite is enough for this app, because the questions are read-only and progress lives in the browser.

**Laravel Cloud** (simplest): create an application from this GitHub repository, then set

- Build commands: `composer install --no-dev --optimize-autoloader` and `npm ci && npm run build`
- Deploy commands: `php artisan migrate --force` and `php artisan db:seed --force`
- Environment: `APP_ENV=production`, `APP_DEBUG=false`, and a database (Laravel Cloud's managed database, or SQLite on a persistent disk)

**A small server (VPS)** with PHP-FPM and Nginx:

```bash
git clone <repo> cse && cd cse
composer install --no-dev --optimize-autoloader
cp .env.example .env && php artisan key:generate     # then set APP_ENV=production, APP_DEBUG=false, APP_URL
touch database/database.sqlite
php artisan migrate --force && php artisan db:seed --force
npm ci && npm run build
php artisan config:cache && php artisan route:cache && php artisan view:cache
```

Point Nginx's document root at `public/` and make `storage/`, `bootstrap/cache/` and `database/` writable by the web server. To update: `git pull`, repeat the install, build and seed steps, then clear the caches with `php artisan optimize`.
