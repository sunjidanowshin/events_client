# CommunityCare

CommunityCare is a social development events platform for people who want to do something good in their community. Volunteers can discover local service events, join a cause, and keep track of everything they have signed up for. Organisers can create and manage their own events from the same place.

- **Live site:** https://events-client-ashy.vercel.app
- **API server:** https://events-server-eosin.vercel.app

## Features

- Browse upcoming community events in a responsive card grid with loading skeletons and friendly empty states.
- Search events by title and filter them by type, including cleanup, plantation, donation, distribution, awareness, health camp and more.
- Create an event with a title, description, type, location, date and thumbnail image, with inline validation on every field.
- Join an event in one click, with duplicate joins and past events handled gracefully through clear toast messages.
- Track joined events on a dedicated page, sorted by event date so the next event is always at the top.
- Manage the events you created: update details in a modal or delete an event with a custom confirmation dialog.
- Sign in or register with email and password, or continue with Google through BetterAuth.
- Stay signed in across reloads, with private routes protected on the server and on the client.
- Switch between a custom light and dark theme, with the choice remembered in the browser.
- Fully responsive layout with a mobile navbar menu, mobile-friendly event cards and tables that turn into cards on small screens.

## Tech stack

- Next.js 16 App Router with JavaScript
- React 19
- Tailwind CSS 4 and DaisyUI 5 with custom light and dark themes
- BetterAuth with the MongoDB adapter
- MongoDB Atlas
- JWT signed with `jose` for authenticating requests to the Express API
- react-hot-toast for success and error messages
- react-icons for interface icons
- Open Sans loaded through `next/font`

## Run locally

```bash
npm install
```

Create a `.env.local` file in the project root and fill in the environment variables listed below. You also need the Express API server running and its URL set as `NEXT_PUBLIC_API_URL`.

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

To check the production build locally:

```bash
npm run build
npm start
```

## Environment variables

The client expects these variable names in `.env.local` (or in the hosting dashboard). Keep the values private.

- `BETTER_AUTH_URL`
- `BETTER_AUTH_TRUSTED_ORIGINS`
- `BETTER_AUTH_SECRET`
- `JWT_SECRET`
- `MONGODB_URI`
- `MONGODB_DB`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `NEXT_PUBLIC_API_URL`

`JWT_SECRET` must be the same secret used by the API server so tokens created by the client can be verified by the server.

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
  error.js                     Friendly error boundary
  global-error.js              Root error fallback
  globals.css                  Tailwind, DaisyUI and custom themes
  layout.js                    Font, metadata, navbar, footer and theme script
  page.js                      Home page with banner, features and gallery
  not-found.js                 Custom 404 page
components/
  auth/                        Login and register forms with password toggle
  events/                      Event cards, forms, filters and tables
  Footer.jsx                   Footer with links and contact details
  Navbar.jsx                   Navbar with profile dropdown and mobile menu
  NewsletterForm.jsx           Newsletter input with toast
  PrivateRoute.jsx             Server-side session check
  ThemeToggle.jsx              Light and dark theme switch
  ToastProvider.jsx            react-hot-toast setup
lib/
  api.js                       Fetch helper with JWT, safe error messages and 401 handling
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
npm run dev     # start the development server
npm run build   # create a production build
npm start       # run the production build
```

## Deployment

The client is deployed on Vercel and talks to the Express API server listed above. Deployment notes for Vercel, MongoDB Atlas and Google OAuth are in [DEPLOYMENT.md](./DEPLOYMENT.md).
