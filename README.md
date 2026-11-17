# CSE Reviewer 2026 Practice Test

A practice test built from the Civil Service Exam Reviewer 2026: 856 questions in 30 sections. Sections such as R.A. 6713, peace and human rights, environment, data interpretation and spelling were written separately to cover the rest of the CSC exam scope; they are not from the reviewer file.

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

## Where things are

| Path | What |
| --- | --- |
| `database/data/questions.json` | All questions, choices, answers and notes |
| `database/seeders/ReviewerSeeder.php` | Loads that file into the database |
| `database/migrations/2026_11_10_000000_create_reviewer_tables.php` | `sections`, `passages`, `questions` tables |
| `app/Http/Controllers/Api/SectionController.php` | The three API endpoints |
| `resources/js/` | React app (`app.jsx`, `components/`, `api.js`, `store.js`) |
| `resources/css/app.css` | Styles |

To change a question or an answer, edit `questions.json` and run `php artisan db:seed` again. In that file `ans` is the choice index (0 = a), `alt` is a second accepted answer, and `note` is the text shown after answering.

Progress is saved per browser in localStorage; there are no user accounts.
