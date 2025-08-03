// src/components/SaveSketchButton.jsx
import React from "react";
import { saveSketch } from "../api";

export default function SaveSketchButton({ projectId, sketchData }) {
  const handleSave = async () => {
    if (!projectId || !sketchData) {
      alert("No project selected or no sketch data to save.");
      return;
    }

    try {
      await saveSketch(projectId, sketchData);
      alert("Sketch saved!");
    } catch (err) {
      console.error(err);
      alert("Failed to save sketch.");
    }
  };

  return (
    <button onClick={handleSave}>💾 Save Sketch</button>
  );
}