import React, { useState, useEffect } from "react";

export default function RoomControls({ setSketchData }) {
  const [width, setWidth] = useState(10);
  const [length, setLength] = useState(8);
  const [wallHeight, setWallHeight] = useState(3);

  useEffect(() => {
    const hw = width / 2;
    const hl = length / 2;
    const y = 0;
    const A = [-hw, y, -hl];
    const B = [ hw, y, -hl];
    const C = [ hw, y,  hl];
    const D = [-hw, y,  hl];
    const walls = [
      { type: "wall", points: [A, B], height: wallHeight },
      { type: "wall", points: [B, C], height: wallHeight },
      { type: "wall", points: [C, D], height: wallHeight },
      { type: "wall", points: [D, A], height: wallHeight }
    ];
    setSketchData({ shapes: walls });
  }, [width, length, wallHeight, setSketchData]);

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label>
        Width:
        <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
      </label>
      <label style={{ marginLeft: "1rem" }}>
        Length:
        <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} />
      </label>
      <label style={{ display: "block", marginTop: "0.5rem" }}>
        Wall Height:
        <input type="number" value={wallHeight} onChange={(e) => setWallHeight(Number(e.target.value))} />
      </label>
    </div>
  );
}