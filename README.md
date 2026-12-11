# NatyFit App

A web application for managing workouts and training plans. The MVP is intended for one trainer, Naty, and her athletes.

The athlete dashboard is implemented with sample data. The next stage is the trainer dashboard. There is currently no authentication, authorization, data persistence, backend, or real video playback.

## Technology stack

- React and TypeScript.
- Vite with `@vitejs/plugin-react` and HMR.
- React Router for navigation.
- React Bootstrap and Bootstrap for components and responsive grids.
- Plain CSS with shared color variables and a mobile-first layout.
- React `useState` for local state; Context API is not used yet.
- JSON files for sample data.
- ESLint with TypeScript, React Hooks, and React Refresh rules.

The React Compiler is not enabled. Type-aware ESLint rules remain a possible improvement to the current configuration.

## Development commands

With Node.js and npm available, install the project dependencies with `npm install`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with HMR. |
| `npm run build` | Check TypeScript and build for production. |
| `npm run preview` | Preview the production build. |
| `npm run lint` | Run ESLint. |

## Architecture and project structure

The project follows Screaming Architecture: features are grouped by business domain. Shared components, models, and utilities live in `shared`. Hexagonal architecture principles guide separation of responsibilities without adding unnecessary layers.

The current source structure is:

```text
src/
├── assets/
│   ├── fonts/
│   └── styles/global.css
├── data/
│   ├── athletes.json
│   ├── exercises.json
│   └── training-plans.json
├── features/
│   ├── athletes/          # Dashboard, plan summary, and Athlete model
│   ├── exercises/models/ # Exercise model
│   └── training-plans/   # Plan detail, day/exercise cards, and TrainingPlan model
├── shared/
│   ├── components/       # Header and footer
│   ├── models/           # TrainingDay, TrainingBlock, and TrainingExercise
│   └── utils/formatDuration.ts
├── App.tsx
├── App.css
├── main.tsx
└── README.md
```

Data is currently imported directly from JSON. Context, services, and layout directories have not been introduced. Development conventions are documented in [AGENTS.md](./AGENTS.md).

## Implemented data models

| Model | Purpose |
| --- | --- |
| `Athlete` | Athlete details, trainer reference, role, and account status. |
| `Exercise` | Central library entry with a name, active status, and optional muscle group, description, instructions, and video URL. |
| `TrainingPlan` | Trainer and athlete references, name, description, status, days, and creation/update dates. |
| `TrainingDay` | Named day containing training blocks. |
| `TrainingBlock` | Named block containing exercises, with optional instructions, rounds, and duration. |
| `TrainingExercise` | Exercise assignment with its own ID, an `exerciseId`, and optional training parameters. |

The structure is `TrainingPlan → TrainingDay → TrainingBlock → TrainingExercise`. Plan statuses are `draft`, `active`, `paused`, and `completed`.

Exercise assignments can include `sets`, `reps`, `weight`, `durationSeconds`, `restSeconds`, and `notes`. Rounds belong to the block. Missing parameters are omitted from the display; zero values remain visible, and a `null` weight is hidden. Block instructions describe combinations and transfers; exercise notes hold specific directions.

`Trainer`, `TrainingTemplate`, and `Membership` are planned models and are not implemented yet.

## Sample data

The files in `src/data` provide one sample athlete, a centralized library of **47 exercises**, and **three training plans**:

| ID | Name | Status | Days |
| --- | --- | --- | --- |
| `1` | Entrenamiento funcional | `active` | Two: lower body and upper body. |
| `2` | Entrenamiento funcional EMOM | `draft` | Monday: warm-up and EMOM blocks. |
| `3` | Entrenamiento de musculación | `draft` | Five: Monday through Friday, with strength work and final cardio. |

All three plans reference the same sample trainer and athlete. Only plan `1` is active.

Each assignment references the library through `exerciseId`. The same exercise can appear in multiple blocks or plans with different assignment IDs and parameters. For example, Jumping jacks has a 30-second duration in the warm-up and no individual parameters in the EMOM block.

JSON files are static fixtures, not a database. Local UI state is kept in memory and resets on reload. There is no backend, browser storage, or persistence of application changes.

## Athlete dashboard and navigation

React Router uses `BrowserRouter` with two routes:

| Route | Screen |
| --- | --- |
| `/` | `AthleteDashboard`: greeting and active plan summary through `TrainingPlanCard`. |
| `/training-plans/:planId` | `TrainingPlanDetail`: plan description, day selection, and workout details. |

The dashboard uses the first athlete in the sample data and finds that athlete's active plan. The plan card links to its detail, which includes a link back to the dashboard.

The detail shows one `TrainingDayCard` at a time. With two or more days, buttons display each day's number and name. The selection is stored in `selectedDayId` using `useState`; the first day is shown initially and whenever the selected ID is unavailable. A single-day plan does not show the selector.

The selected button uses `aria-pressed` and the primary color. Buttons wrap on smaller screens, provide visible keyboard focus, and have a minimum height of `2.75rem`. The day card is centered using the React Bootstrap grid.

`TrainingDayCard` displays blocks, instructions, rounds, and block durations. `TrainingExerciseCard` displays library details, assignment parameters, and trainer notes. Messages cover missing athletes or plans, no active plan, plans without days, days without blocks, blocks without exercises, and unavailable library exercises.

Draft plans can currently be opened directly at `/training-plans/2` and `/training-plans/3`. Routes do not enforce plan ownership, availability, account status, or membership access.

## Durations and video references

Durations and rests are stored in seconds. The shared `formatDuration` utility in `src/shared/utils/formatDuration.ts` formats block durations, exercise durations, and rests in Spanish, including singular and plural forms: `0 segundos`, `1 minuto`, `1 minuto y 30 segundos`, and `20 minutos`.

Exercise cards include a 16:9 visual placeholder with a play icon and the text “Video explicativo / Próximamente”. It is a visual reference only: there is no video storage, player, or real playback.

## Pending work and next stage

The next stage is development of the **trainer dashboard**:

- Athlete and exercise management.
- Training template management.
- Creation, editing, and assignment of training plans.
- Membership management.

Account and membership access rules, authorization, and a plan history interface are still pending. There is no authentication or data persistence; backend integration and real video playback are outside the current implementation stage.

The athlete interface also has minor improvements pending, such as hiding the parameter container when an exercise has no parameters.

