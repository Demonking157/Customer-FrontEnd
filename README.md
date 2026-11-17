# Customer Form Frontend

Vite + React page with ten required inputs. It submits to `POST /api/submissions`.

## Local setup

    cp .env.example .env
    npm install
    npm run dev

## Cross-repository workflow

`.github/workflows/impact-analysis.yml` checks out `Demonking157/customer-form-backend`, validates the shared contract, confirms the API route and SQLite columns, runs backend tests, then writes `impact-report.json`.
