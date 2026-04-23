# Context Demo Frontend

## 1. Project Overview

This repository implements a React single-page application for basic user access flows:

- User signup form with role/gender fields
- User login form
- Dashboard view with user list retrieval
- Profile view with a change-password form UI
- Shared app layout with top navigation and footer

The app is frontend-only in this repository. It sends HTTP requests to an external backend at `http://localhost:5001` for authentication and user data.

## 2. Features (with Implementation Details)

### Core System Features

- **Route-driven SPA shell**
  - **What it does:** Defines all user-facing routes and renders page content inside a shared layout.
  - **How it works:** `App` wraps the router in `UserContextProvider`, then mounts nested routes under `AppLayout`. `AppLayout` renders `Navbar`, an `Outlet`, and a fixed footer.
  - **Key modules:** `src/App.js`, `src/layouts/AppLayout.jsx`, `src/components/Navbar.jsx`
  - **Execution flow:** Browser path -> `BrowserRouter` route match -> page component rendered in `Outlet`.

- **Session marker using localStorage**
  - **What it does:** Persists the logged-in username locally and clears it on logout.
  - **How it works:** On successful login, `Login` stores `res.data.user.username` under `localStorage['user']`. Navbar logout clears `localStorage['user']` and navigates to `/login`.
  - **Key modules:** `src/pages/Login.jsx`, `src/components/Navbar.jsx`
  - **Execution flow:** Login success -> `localStorage.setItem` -> user can browse routes; logout click -> `removeItem` -> redirect.

- **In-memory role context**
  - **What it does:** Provides a global `role` state with setter through React context.
  - **How it works:** `UserContextProvider` holds `role` in `useState` and exposes `{ role, setRole }`.
  - **Key modules:** `src/context/UserContext.jsx`
  - **Execution flow:** Provider mounts at app root -> descendants can read/write role with `useContext(UserContext)`.

### Evaluation Engine Features

- **No evaluation engine is implemented in this repository**
  - **Observed code state:** There are no evaluator modules, rule engines, queues, workers, scoring pipelines, or background processing code paths in this codebase.

### API Features (Frontend-Integrated Calls)

- **Signup request integration**
  - **What it does:** Submits user registration data to backend and redirects to login on success.
  - **How it works:** Signup form state is managed by `useReducer`; clicking Sign Up sends `axios.post('http://localhost:5001/api/user', state)`.
  - **Key modules:** `src/pages/Signup.jsx`
  - **Execution flow:** Input changes -> reducer state update -> submit -> POST `/api/user` -> success navigates to `/login`.

- **Login request integration**
  - **What it does:** Authenticates user credentials and navigates to dashboard.
  - **How it works:** Login form holds `user/password` in `useReducer`; submit posts `{ username, password }` to `POST /api/login`.
  - **Key modules:** `src/pages/Login.jsx`
  - **Execution flow:** Submit -> POST `/api/login` -> on success save username to localStorage -> navigate `/dashboard`.

- **User listing request integration**
  - **What it does:** Fetches and displays users on dashboard.
  - **How it works:** `Users` calls `axios.get('http://localhost:5001/api/user')` in `useEffect` on mount and renders `res.data.data` in an HTML table.
  - **Key modules:** `src/pages/Users.jsx`, `src/pages/Dashboard.jsx`
  - **Execution flow:** Dashboard render -> `Users` mount -> GET `/api/user` -> table rows rendered from state.

### UI Features

- **Signup page form**
  - **What it does:** Collects username, password, email, mobile number, gender, and role.
  - **How it works:** Controlled inputs dispatch to reducer field updates; MUI `RadioGroup` and `Select` bind to same reducer state.
  - **Key modules:** `src/pages/Signup.jsx`
  - **Execution flow:** User input -> reducer updates -> submit handler posts state payload.

- **Login page form**
  - **What it does:** Captures credentials and supports navigation to signup.
  - **How it works:** Two reducer actions (`SET_USER`, `SET_PASSWORD`) update local state; buttons trigger login and route transition.
  - **Key modules:** `src/pages/Login.jsx`
  - **Execution flow:** Type credentials -> click Login -> backend call; click secondary button -> `/signup`.

- **Dashboard and users table**
  - **What it does:** Shows greeting and user table.
  - **How it works:** `Dashboard` consumes role from context and renders `Users`, which maps fetched data into `<tr>` rows.
  - **Key modules:** `src/pages/Dashboard.jsx`, `src/pages/Users.jsx`
  - **Execution flow:** Dashboard route -> role string rendered -> users fetched/rendered.

- **Profile + change password form UI**
  - **What it does:** Displays a change password form with old/new/retype fields.
  - **How it works:** `ChangePassword` uses reducer state and validates new/retype match before logging action to console.
  - **Key modules:** `src/pages/Profile.jsx`, `src/components/ChangePassword.jsx`
  - **Execution flow:** Input changes -> reducer updates -> submit -> client-side match check -> console log path.

- **Fallback error page**
  - **What it does:** Handles unknown routes.
  - **How it works:** Catch-all route `path="*"` renders `Error`.
  - **Key modules:** `src/App.js`, `src/pages/Error.jsx`
  - **Execution flow:** No route match -> `Error` component returns simple message.

### Infrastructure / DevOps

- **Build and dev tooling**
  - **What it does:** Provides scripts for development, test, and production build.
  - **How it works:** Uses Create React App (`react-scripts`) commands in `package.json`.
  - **Key modules:** `package.json`
  - **Execution flow:** `npm start` (dev server), `npm test` (Jest via CRA), `npm run build` (production bundle), `npm run eject`.

- **Baseline testing scaffold**
  - **What it does:** Includes default CRA test setup.
  - **How it works:** `setupTests.js` enables `@testing-library/jest-dom`; `App.test.js` contains the starter test (currently not aligned with actual UI text).
  - **Key modules:** `src/setupTests.js`, `src/App.test.js`
  - **Execution flow:** `npm test` loads jest-dom setup then executes test files.

- **No Docker/CI/CD/workers in repo**
  - **Observed code state:** No Dockerfiles, compose files, workflow pipelines, queue infrastructure, or worker processes are present.

## 3. Architecture Overview

### Components and Interactions

1. **Browser Entry**
   - `src/index.js` mounts `<App />` via ReactDOM and `StrictMode`.

2. **App Composition**
   - `src/App.js` wraps the app in:
     - `UserContextProvider` (global role state)
     - `BrowserRouter` + nested routes

3. **Shared Layout Layer**
   - `AppLayout` applies a fixed header and footer and renders current route page in `Outlet`.
   - `Navbar` provides route links and logout behavior.

4. **Page Layer**
   - `Login`, `Signup`, `Dashboard`, `Profile`, and `Error` are route-level views.

5. **HTTP Integration Layer (Client Side)**
   - `axios` calls from page components communicate with backend API endpoints on `localhost:5001`.

## 4. Execution Flow

### Submission -> Processing -> Evaluation -> Result

There is no evaluation pipeline implemented in this repository. The implemented runtime flow is:

1. **Submission (UI input)**
   - User submits login/signup form in `Login` or `Signup`.

2. **Processing (frontend request dispatch)**
   - Component serializes reducer state and sends `axios.post` to backend endpoints.

3. **Backend response handling (frontend side)**
   - On signup success, app navigates to `/login`.
   - On login success, app stores username in localStorage and navigates to `/dashboard`.

4. **Result rendering**
   - `Dashboard` loads and `Users` issues `GET /api/user`.
   - Returned user list is rendered in a table.

5. **Session exit**
   - Logout in `Navbar` clears localStorage user marker and redirects to login.

## 5. Tech Stack

- **Frontend Framework:** React 19
- **Routing:** `react-router` (v7 package usage with `BrowserRouter`, `Routes`, `Route`, `Outlet`, `Link`, `useNavigate`)
- **UI Component Library:** Material UI (`@mui/material`) with Emotion (`@emotion/react`, `@emotion/styled`)
- **HTTP Client:** Axios
- **State Management:** React hooks (`useState`, `useReducer`, `useContext`, `useEffect`, `useCallback`)
- **Build Tooling:** Create React App (`react-scripts`)
- **Testing:** Jest + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`)
- **Performance helper:** `web-vitals` via `reportWebVitals`

## 6. Key Modules / Folder Structure

```text
contextdemo/
├── public/                    # CRA static template assets (index.html, manifest)
├── src/
│   ├── components/            # Reusable UI pieces (Navbar, ChangePassword)
│   ├── context/               # Global React context (UserContext)
│   ├── layouts/               # Shared route layout (AppLayout)
│   ├── pages/                 # Route-level views (Login, Signup, Dashboard, Profile, Users, Error)
│   ├── App.js                 # Top-level router and provider composition
│   └── index.js               # React entry point and app mount
├── package.json               # Dependencies and npm scripts
└── README.md
```

## Running the Project

Install dependencies:

```bash
npm install
```

Run in development mode:

```bash
npm start
```

Build production bundle:

```bash
npm run build
```

Run tests:

```bash
npm test
```
