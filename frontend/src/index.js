import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

// Permanently hide the Emergent platform badge across renders / external script changes.
(function killEmergentBadge() {
  const hide = () => {
    const el = document.getElementById("emergent-badge");
    if (!el) return;
    el.style.setProperty("display", "none", "important");
    el.style.setProperty("visibility", "hidden", "important");
    el.style.setProperty("opacity", "0", "important");
    el.style.setProperty("pointer-events", "none", "important");
    el.setAttribute("aria-hidden", "true");
    el.setAttribute("tabindex", "-1");
  };
  hide();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hide);
  }
  window.addEventListener("load", hide);
  if (typeof MutationObserver !== "undefined") {
    const obs = new MutationObserver(hide);
    obs.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });
  }
})();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
