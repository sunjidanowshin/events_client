# CommunityCare

**Live site:** https://your-project.vercel.app _(replace this with the real Vercel URL after deployment)_

CommunityCare is a social development events platform for people who want to do something good in their community. Users can create, join, and keep track of social service events such as cleanup drives, tree plantation programs, donation campaigns, and winter clothes distribution.

## Features

- Browse upcoming community events in a responsive card grid.
- Create new events with a title, type, location, date, image, and description.
- Join events with one click and see them on your joined events page.
- Manage the events you created and update or delete them when needed.
- Sign in with email and password or continue with Google.
- Switch between light and dark themes, with the choice saved in the browser.
- Clear toast messages for success and error states across the app.
- Fully responsive layout for mobile, tablet, and desktop.

## Tech stack

- Next.js 16 (App Router, JavaScript)
- Tailwind CSS 4 and DaisyUI 5
- BetterAuth with the MongoDB adapter
- MongoDB Atlas
- react-hot-toast and react-icons
- Open Sans loaded through `next/font`

## Getting started

```bash
npm install
```

Copy `.env.example` to `.env.local` and fill in the values. The full list is explained in [DEPLOYMENT.md](./DEPLOYMENT.md).

```bash
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Name | Required | What it is |
| --- | --- | --- |
| `BETTER_AUTH_URL` | Yes | Base URL used by BetterAuth, for example `http://localhost:3000` |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Yes | Allowed origins, comma separated |
| `BETTER_AUTH_SECRET` | Yes | Random secret used to sign sessions |
| `JWT_SECRET` | Yes | Shared secret used to sign API tokens, must match the server |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string |
| `MONGODB_DB` | Yes | Database name, `communitycare` |
| `GOOGLE_CLIENT_ID` | Yes | OAuth client ID from Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | Yes | OAuth client secret from Google Cloud Console |
| `NEXT_PUBLIC_API_URL` | Yes | URL of the Express API server |

## Project structure

```
app/
  api/auth/[...all]/route.js   BetterAuth API route
  api/token/route.js           Creates a JWT for the Express API
  create-event/                Private create event page
  events/                      Public event list
  events/[id]/                 Public event details page
  joined-events/               Private joined events page
  login/                       Login page
  manage-events/               Private manage events page
  register/                    Register page
  upcoming-events/             Old link that redirects to /events
  globals.css                  Tailwind, DaisyUI and custom themes
  layout.js                    Font, navbar, footer and theme script
  page.js                      Home page with banner, features and gallery
  not-found.js                 Custom 404 page
components/
  auth/                        Login and register forms
  events/                      Event cards, forms, filters and tables
  Footer.jsx                   Footer with links and contact details
  Navbar.jsx                   Navbar with profile dropdown
  NewsletterForm.jsx           Newsletter input with toast
  PrivateRoute.jsx             Server-side session check
  ThemeToggle.jsx              Light and dark theme switch
  ToastProvider.jsx            react-hot-toast setup
lib/
  api.js                       Fetch helper with JWT and 401 handling
  auth.js                      BetterAuth server config
  auth-client.js               BetterAuth React client
  events.js                    Event types and form validation
  format.js                    Date helpers
  mongodb.js                   MongoDB connection
  validation.js                Email, password and redirect checks
proxy.js                       Fast route guard for private pages
```

## Scripts

```bash
npm run dev     # start development server
npm run build   # production build
npm start       # run the production build
```

## Deployment

Step-by-step Vercel, MongoDB, and Google OAuth instructions are in [DEPLOYMENT.md](./DEPLOYMENT.md).
