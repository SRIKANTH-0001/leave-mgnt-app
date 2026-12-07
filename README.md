# Leave Management App

**Live Demo:** Add the Vercel URL after deployment  
**GitHub Repository:** [SRIKANTH-0001/leave-mgnt-app](https://github.com/SRIKANTH-0001/leave-mgnt-app)

## Overview

A responsive leave management application built with React and TypeScript. Users can review leave balances, submit leave requests, and manage requests through a status-filtered history. The frontend fetches and updates leave data through a JSON Server REST API. Redux Toolkit manages shared state and asynchronous API operations.

## Screenshots

Screenshots are not included yet. Capture the application and save the image files in `docs/screenshots/`. Suggested screenshots:

- `dashboard.png` — leave balance cards and recent requests
- `apply-form.png` — leave application form
- `leave-history.png` — history table and status filters
- `leave-details.png` — individual leave request details
- `mobile-dashboard.png` — responsive mobile layout

Embed each screenshot here after adding it to the repository. For example:

```md
![Leave dashboard](docs/screenshots/dashboard.png)
```

## Features

- **Leave dashboard:** View casual, sick, and earned leave balances, total approved days, and up to four recent requests.
- **Apply for leave:** Choose a leave type, date range, and reason.
- **Form validation:** Check required fields, reject past start dates, validate date order and reason length, check the available balance, and detect overlaps with pending or approved requests.
- **Leave history:** Browse requests and filter by Pending, Approved, or Rejected status. The selected filter is reflected in the URL query string.
- **Request actions:** Approve or reject pending requests from the history table, or cancel a pending request.
- **Leave details:** View an individual request's dates, number of days, reason, and status.
- **Loading and error feedback:** Show the user when data is loading or an API request fails.
- **Responsive interface:** Adapt the dashboard, application form, and tables to smaller screens.
- **Client-side routing:** Navigate to the dashboard, apply form, history, and individual leave pages, with a not-found page for unknown routes.
- **Typed application state:** Use shared TypeScript types, typed Redux hooks, and typed Redux Toolkit async thunks.

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Dashboard and leave balances |
| `/apply` | Apply for leave |
| `/history` | Leave history |
| `/history?status=Pending` | History filtered by status |
| `/leave/:id` | Details for a leave request |
| Any unmatched route | Not-found page |

## Technology Stack

- React and TypeScript
- Redux Toolkit and React Redux
- React Router
- Tailwind CSS
- Vite
- JSON Server REST API
- GitHub
- Vercel for the frontend deployment
- Render as an example host for the JSON Server API

## API

The application uses these JSON Server endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/leaves` | Load leave requests |
| `GET` | `/leaves/:id` | Load a leave request by ID |
| `POST` | `/leaves` | Create a leave request |
| `PATCH` | `/leaves/:id` | Update a request's status |
| `DELETE` | `/leaves/:id` | Cancel and remove a request |
| `GET` | `/leaveTypes` | Load available leave types and allowances |

The API base URL is configured with `VITE_API_URL`. During local development, the app defaults to `http://localhost:3001`.

## Run Locally

Requirements: Node.js and npm.

1. Clone the repository and enter the project directory.
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start JSON Server in one terminal:
   ```sh
   npm run server
   ```
4. Start the Vite development server in another terminal:
   ```sh
   npm run dev
   ```
5. Open the local Vite URL shown in the terminal.

The API serves the local `db.json` file at `http://localhost:3001`.

To use a different API URL locally, create `.env.local` in the project root:

```env
VITE_API_URL=http://localhost:3001
```

Restart the Vite server after changing environment variables.

## Quality Checks

Build the production frontend:

```sh
npm run build
```

Run ESLint:

```sh
npm run lint
```

## Deployment

Deploy the Vite frontend to Vercel and host JSON Server separately as a public API service. In the Vercel project settings, set `VITE_API_URL` to the API's base URL, without a trailing slash or `/leaves`/`/leaveTypes` path, then redeploy.

On Render's free plan, JSON Server can serve the checked-in `db.json`, but changes made through the app are not guaranteed to persist across restarts or redeploys. JSON Server also does not provide authentication for write requests, so use sample data only and do not expose real employee information.
