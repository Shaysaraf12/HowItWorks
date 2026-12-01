# איך זה עובד (HowItWorks)

A Hebrew, right-to-left site with simple step-by-step guides that help older adults use everyday technology: email, WhatsApp on a computer, printing and online safety.

## Screenshots

### Home page

![Home page with a search box and guide topics](docs/home.png)

### Step-by-step guide

![A guide step with an illustration that highlights the button to click](docs/guide.png)

## Features

- Step-by-step guides with large controls, adjustable text size and a print view
- Search and category filters
- Registration and login, with saved progress
- Admin area for adding, editing and deleting guides, with an image for each step, and for viewing registered users

## Tech

- **Server:** Node.js, Express 5, MongoDB (Mongoose), Zod, sharp (image processing)
- **Client:** React 19, React Router, Vite
- **Auth:** bcrypt password hashes, JWT in an httpOnly, SameSite cookie, rate-limited login

## Getting started

Requires Node.js 22.22 or newer. MongoDB does not need to be installed: `npm run dev` downloads and runs it.

1. Run `npm install`.
2. Copy `server/.env.example` to `server/.env` and set `JWT_SECRET`.
3. Run `npm run dev`.
4. In a second terminal, run `npm run seed` once to load the guides.

The site runs on http://localhost:5173 and the API on http://localhost:5000/api.

To become an admin, register on the site and then run `npm run make-admin you@example.com`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the database, server and client together |
| `npm run seed` | Adds missing starter content |
| `npm run add-images` | Adds the starter illustrations to existing guides |
| `npm run make-admin <email>` | Makes a registered user an admin |
| `npm test` | Runs the API tests on a temporary database |
| `npm run build` | Builds the client for production |

## Structure

```
server/src
  routes/        URL -> middleware -> controller
  controllers/   HTTP request and response
  services/      business logic
  repositories/  data access
  models/        Mongoose models
  schemas/       input validation
  middleware/    auth, validation, rate limiting, errors
  config/        environment and database connection
  data/          starter content
client/src
  pages/         one component per route
  components/    reusable UI
  context/       signed-in user
  hooks/         shared logic
  api/           server calls
  styles/        theme and component styles
```

## API

| Endpoint | Access | Purpose |
| --- | --- | --- |
| `GET /api/health` | Public | Server status |
| `GET /api/categories` | Public | Categories with guide counts |
| `GET /api/guides?category=&search=` | Public | Guide summaries |
| `GET /api/guides/:slug` | Public | A full guide |
| `POST /api/guides` | Admin | Create a guide |
| `PUT /api/guides/:slug` | Admin | Update a guide |
| `DELETE /api/guides/:slug` | Admin | Delete a guide |
| `POST /api/images` | Admin | Upload an image |
| `GET /api/images/:id` | Public | An image |
| `POST /api/auth/register` | Public | Register and log in |
| `POST /api/auth/login` | Public | Log in |
| `POST /api/auth/logout` | Public | Log out |
| `GET /api/auth/me` | Public | Current user, or null |
| `GET /api/users` | Admin | Registered users, without passwords |
| `PUT /api/users/me/completed/:slug` | User | Mark a guide as completed |
