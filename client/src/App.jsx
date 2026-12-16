// App.jsx — the top-level component. It owns the data (the list of options)
// and hands it down to the <Poll /> component to display.

import { useState, useEffect } from "react";
import { getOptions, sendVote } from "./api.js";
import Poll from "./components/Poll.jsx";

// The poll question is hardcoded here on the frontend.
const QUESTION = "Best pizza topping?";

export default function App() {
  // "options" is our live data. "setOptions" replaces it and makes React redraw.
  const [options, setOptions] = useState([]);

  // useEffect with [] runs once, right after the page first appears:
  // we fetch the current results so the bars show real numbers on load.
  useEffect(() => {
    getOptions().then(setOptions);
  }, []);

  // Called when the user clicks an option. We send the vote, and the backend
  // replies with the updated list — we store that, and the bars re-render.
  async function handleVote(id) {
    const updated = await sendVote(id);
    setOptions(updated);
  }

  return (
    <main className="app">
      <h1>LivePoll</h1>
      <h2 className="question">{QUESTION}</h2>
      <Poll options={options} onVote={handleVote} />
      <p className="hint">Click a bar to cast your vote. Everyone shares the same tally.</p>
    </main>
  );
}
