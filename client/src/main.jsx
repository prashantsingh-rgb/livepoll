// main.jsx — the starting point of the React app.
// Its only job: take our top-level <App /> component and drop it into
// the <div id="root"> we left in index.html.

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
