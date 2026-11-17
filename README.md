# CSE 2026 Practice Test

A practice test for the CSC Career Service Examination (CSE-PPT): 559 questions in 23 sections, written to cover the official exam scope (Verbal, Analytical, Numerical and Clerical Ability, and General Information), plus a timed mock exam for the Professional and Sub-Professional levels.

- **Backend:** Laravel 13 (PHP 8.3+), SQLite by default
- **Frontend:** React 19 + React Router, bundled by Vite

The answer key stays on the server. The React app receives questions without answers and asks the API to grade each choice.

## Setup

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

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/sections` | Sections with question counts |
| GET | `/api/sections/{slug}` | One section: directions, passages, questions (no answers) |
| POST | `/api/sections/{slug}/check` | Grade choices. Body: `{"answers": {"<question id>": <choice index>}}` |
| GET | `/api/exams` | Mock exam levels with item counts and time limits |
| GET | `/api/exams/{level}` | A new random exam (`professional` or `subprofessional`), no answers |
| POST | `/api/exams/{level}/grade` | Grade an exam. Body: `{"question_ids": [...], "answers": {"<id>": <choice>}}` |

## Where things are

| Path | What |
| --- | --- |
| `database/questions/build.mjs`, `more-questions.mjs` | Source of every question; builds `questions.json` and `review-sheet.md` |
| `database/data/questions.json` | Built question bank: questions, choices, answers and notes |
| `config/exam.php` | Mock exam blueprints: parts, questions per section, time limits |
| `database/seeders/ReviewerSeeder.php` | Loads that file into the database |
| `database/migrations/2026_11_10_000000_create_reviewer_tables.php` | `sections`, `passages`, `questions` tables |
| `app/Http/Controllers/Api/SectionController.php` | Practice API |
| `app/Http/Controllers/Api/ExamController.php` | Mock exam API |
| `resources/js/` | React app (`app.jsx`, `components/`, `api.js`, `store.js`) |
| `resources/css/app.css` | Styles |

To change a question or an answer, edit `database/questions/build.mjs` or `more-questions.mjs` (write the correct choice first), then run `node database/questions/build.mjs` and `php artisan db:seed`. The build checks every computed math answer and stops if a key is wrong.

## Mock exam

Item totals and time limits follow CSC Examination Advisory No. 02, s. 2026: Professional, 150 items in 3 hours 10 minutes; Sub-Professional, 145 items in 2 hours 40 minutes (the unscored 20-item personal-data questionnaire is left out). The CSC does not publish how many items come from each subtest, so the split in `config/exam.php` is an estimate. When the timer reaches zero the exam locks and is graded; 80% passes.

Progress is saved per browser in localStorage; there are no user accounts.
