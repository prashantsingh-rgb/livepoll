// server.js — the whole backend lives in this one file so it's easy to read top to bottom.
//
// What this file does, in order:
//   1. Open (or create) the SQLite database file.
//   2. Make sure the "options" table exists and has our 4 poll choices.
//   3. Start an Express web server with exactly two API routes.

const express = require("express");
const Database = require("better-sqlite3");

// --- 1. The database -------------------------------------------------------
// better-sqlite3 opens the file poll.db right next to this script.
// If the file doesn't exist yet, it is created automatically on first run.
// This is our "fridge" — data written here survives server restarts.
const db = new Database("poll.db");

// Create the table only if it isn't there already ("IF NOT EXISTS" = safe to run every time).
// Columns: a unique id, the text label, and the running vote count (starts at 0).
db.exec(`
  CREATE TABLE IF NOT EXISTS options (
    id    INTEGER PRIMARY KEY,
    label TEXT    NOT NULL,
    votes INTEGER NOT NULL DEFAULT 0
  )
`);

// --- 2. Seed the poll ------------------------------------------------------
// If the table is empty (very first run), fill it with our 4 starting options.
// We check the count first so we never wipe out real votes on later restarts.
const optionCount = db.prepare("SELECT COUNT(*) AS n FROM options").get().n;
if (optionCount === 0) {
  const insert = db.prepare("INSERT INTO options (label, votes) VALUES (?, 0)");
  // The poll question itself is hardcoded (shown by the frontend); these are its answers.
  insert.run("Pineapple");
  insert.run("Pepperoni");
  insert.run("Mushroom");
  insert.run("Extra cheese");
}

// --- 3. The web server -----------------------------------------------------
const app = express();
app.use(express.json()); // lets Express understand JSON request bodies

// We prepare these SQL statements once and reuse them (faster + tidy).
const getAllOptions = db.prepare("SELECT id, label, votes FROM options ORDER BY id");
const findOption = db.prepare("SELECT id FROM options WHERE id = ?");
const addVote = db.prepare("UPDATE options SET votes = votes + 1 WHERE id = ?");

// ROUTE 1: GET /api/options
// "Show me the current poll." Returns every option with its live vote count.
app.get("/api/options", (req, res) => {
  const options = getAllOptions.all(); // .all() = give me every matching row
  res.json(options);                   // send it back as JSON
});

// ROUTE 2: POST /api/vote/:id
// "I vote for option :id." Adds one vote, then returns the fresh list.
app.post("/api/vote/:id", (req, res) => {
  const id = Number(req.params.id); // the ":id" from the URL arrives as text; make it a number

  // If that id doesn't exist in the table, tell the caller clearly with a 404.
  if (!findOption.get(id)) {
    return res.status(404).json({ error: "Option not found" });
  }

  addVote.run(id);                 // the actual vote: votes = votes + 1 for this id
  res.json(getAllOptions.all());   // reply with the updated counts so the UI can refresh
});

// Start listening. Open http://localhost:4000/api/options in a browser to see raw data.
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`LivePoll kitchen (backend) is cooking on http://localhost:${PORT}`);
});
