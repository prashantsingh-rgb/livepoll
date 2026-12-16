# LivePoll 🍕

A tiny, complete live-voting app. One question, four options, and bars that
grow as votes come in. Open it in two browser tabs and watch them stay in sync.

This README is written for a complete beginner. No prior web knowledge needed.

---

## The restaurant metaphor (read this first)

A web app is like a restaurant:

- **Frontend = the waiter.** It's what you see and talk to (the page in your
  browser). It takes your order (your click) but doesn't cook anything itself.
- **Backend = the kitchen.** You never see it, but it does the real work:
  it receives the order from the waiter and decides what happens.
- **Database = the fridge.** Where ingredients and data are stored so nothing
  is lost when the kitchen closes for the night (when the server restarts).

When you click an option, the waiter (frontend) runs to the kitchen (backend),
the kitchen updates the fridge (database), and the waiter comes back and shows
you the new numbers. That's the whole app.

---

## What you need installed

Just **Node.js** (version 18 or newer). Node comes with `npm`, which installs
the small helper libraries this app uses.

Check it's there by running this in a terminal:

```
node --version
```

If you see a version number, you're good. If not, install Node from
https://nodejs.org (pick the "LTS" version).

---

## How to run it (two terminals)

This app has two halves — the kitchen and the waiter — so you run **two
terminal windows**, one for each. Leave both open while you use the app.

### Terminal 1 — start the backend (the kitchen)

```
cd livepoll/server
npm install
npm start
```

You should see: `LivePoll kitchen (backend) is cooking on http://localhost:4000`

### Terminal 2 — start the frontend (the waiter)

```
cd livepoll/client
npm install
npm run dev
```

You should see a line with a local URL. Open it in your browser:

```
http://localhost:5173
```

That's the app. Click a bar to vote. Refresh the page — your votes are still
there (they're in the fridge). Open a second tab to confirm everyone sees the
same tally.

> **Note on connecting the two halves:** the frontend (port 5173) and backend
> (port 4000) are different addresses, and browsers normally block a page from
> calling a different address. We solved this the simple way with a **Vite
> proxy**: any request starting with `/api` is quietly forwarded to the backend.
> That's set up in `client/vite.config.js` — nothing for you to configure.

---

## Plain-English glossary

- **React** — a popular toolkit for building the visible page out of small
  reusable pieces called "components". It updates the screen for you when data
  changes, so you don't manually rewrite the page.
- **Vite** — the tool that runs the React app while you develop it. It serves
  the page at `localhost:5173` and reloads instantly when you edit a file.
- **Node.js** — lets you run JavaScript outside the browser. It's what powers
  the backend (the kitchen).
- **Express** — a small library for Node that makes it easy to create a web
  server with "routes" (URLs the app responds to).
- **API** — "Application Programming Interface". A menu of requests the backend
  understands. Here it's just two items: *get the options* and *cast a vote*.
- **SQLite** — a tiny database that lives in a single file (`poll.db`). No
  separate program to install or start — it's just a file on disk.
- **SQL** — the language used to talk to a database: "give me these rows",
  "add one to this number", and so on.
- **JSON** — a simple text format for passing data around, like
  `[{ "id": 1, "label": "Pineapple", "votes": 3 }]`. The waiter and kitchen
  speak to each other in JSON.

---

## What happens when I click an option (step by step)

Follow one click all the way through:

1. **Browser** — you click the "Pepperoni" bar. That bar is a button rendered
   by `OptionBar.jsx`, which calls `onVote(2)` (2 is Pepperoni's id).
2. **App.jsx** — its `handleVote(2)` function runs and calls `sendVote(2)`.
3. **api.js** — `sendVote(2)` sends a `POST` request to `/api/vote/2`.
4. **Vite proxy** — sees `/api` and forwards the request to the backend at
   `http://localhost:4000/api/vote/2`.
5. **Express route** (`server.js`) — the `POST /api/vote/:id` route catches it.
   It checks that option `2` exists (if not, it replies `404 Not Found`).
6. **SQL UPDATE** — it runs `UPDATE options SET votes = votes + 1 WHERE id = 2`,
   so Pepperoni's count goes up by one in `poll.db` (the fridge).
7. **Response** — the route reads the full, updated list back out of the
   database and sends it to the waiter as JSON.
8. **React re-render** — back in `App.jsx`, `setOptions(updated)` stores the new
   list. React notices the data changed and redraws the bars, so Pepperoni's
   bar grows and its number ticks up. Done!

---

## The API (only two routes)

| Method | Route            | What it does                                              | Returns                        |
| ------ | ---------------- | --------------------------------------------------------- | ------------------------------ |
| GET    | `/api/options`   | Get all options with their current vote counts            | JSON array of options          |
| POST   | `/api/vote/:id`  | Add one vote to the option with this `id`                 | The updated JSON array         |

`POST /api/vote/:id` returns **404** if the `id` doesn't exist.

Example of what an option looks like in JSON:

```json
{ "id": 1, "label": "Pineapple", "votes": 3 }
```

---

## Start fresh (reset all votes)

Want to wipe the tally and start from zero? Just **delete the database file**:

```
livepoll/server/poll.db
```

Stop the backend (press `Ctrl + C` in Terminal 1), delete that file, then run
`npm start` again. The app recreates `poll.db` and re-seeds the four options
with zero votes. Empty the fridge, restock the fridge. 🧊

---

## Folder structure

```
livepoll/
  server/            the backend (kitchen)
    server.js        the whole backend: database + the two API routes
    package.json     its dependencies and the "npm start" command
  client/            the frontend (waiter)
    index.html       the empty page React fills in
    vite.config.js   dev server settings + the /api proxy to the backend
    src/
      main.jsx       starting point; mounts the app
      App.jsx        holds the data and the vote handler
      api.js         the one place that talks to the backend
      components/
        Poll.jsx     renders one bar per option
        OptionBar.jsx a single clickable bar + count
      styles.css     the colors and layout
  README.md          this file
```

---

Made for Prashant Kumar Singh — MCA, Section C.
