import React from "react";

export default function BuildingToolPanel({ mode, setMode }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <h4>Building Tools</h4>
      <button onClick={() => setMode("wall")}>🧱 Wall</button>
      <button onClick={() => setMode("window")}>🪟 Window</button>
      <button onClick={() => setMode("door")}>🚪 Door</button>
    </div>
  );
}