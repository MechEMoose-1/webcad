import React from "react";

export default function DrawingToolbar({ mode, setMode }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <strong>Tool:</strong>{" "}
      <button onClick={() => setMode("cube")} disabled={mode === "cube"}>Cube</button>
      <button onClick={() => setMode("line")} disabled={mode === "line"}>Line</button>
      <button onClick={() => setMode("rectangle")} disabled={mode === "rectangle"}>Rectangle</button>
    </div>
  );
}