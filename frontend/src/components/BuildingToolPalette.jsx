import React from "react";

export default function BuildingToolPalette({ mode, setMode }) {
  return (
    <div style={{ padding: "1rem", background: "#222", color: "#fff", width: "200px" }}>
      <h3>Building Tools</h3>
      <button onClick={() => setMode("wall")} disabled={mode === "wall"}>🧱 Wall</button><br />
      <button onClick={() => setMode("floor")} disabled={mode === "floor"}>🪵 Floor</button><br />
      <button onClick={() => setMode("cube")} disabled={mode === "cube"}>🧊 Cube</button>
    </div>
  );
}