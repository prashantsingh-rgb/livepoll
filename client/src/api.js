// api.js — the ONE place that talks to the backend.
// Keeping all network calls here means the components stay simple:
// they just say "getOptions()" or "sendVote(3)" without worrying about URLs.
//
// Both functions return the fresh list of options, so the UI can redraw the bars.

// Ask the kitchen for the current poll results.
export async function getOptions() {
  const res = await fetch("/api/options"); // the "/api" part is forwarded to the backend by Vite's proxy
  if (!res.ok) throw new Error("Could not load options");
  return res.json(); // -> [{ id, label, votes }, ...]
}

// Tell the kitchen "one vote for this option", and get the updated list back.
export async function sendVote(id) {
  const res = await fetch(`/api/vote/${id}`, { method: "POST" });
  if (!res.ok) throw new Error("Could not send vote");
  return res.json(); // -> the same shape as getOptions(), but with the new count
}
