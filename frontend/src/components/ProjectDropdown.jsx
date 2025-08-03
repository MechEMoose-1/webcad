// src/components/ProjectDropdown.jsx
import React, { useEffect, useState } from "react";
import { getProjects, getSketches } from "../api";

export default function ProjectDropdown({ onLoadSketch }) {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const handleChange = async (e) => {
    const projectId = e.target.value;
    setSelected(projectId);
    const sketches = await getSketches();
    const latestSketch = sketches
      .filter(sk => sk.project === parseInt(projectId))
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];

    if (latestSketch) {
      onLoadSketch(latestSketch.data);
    } else {
      onLoadSketch(null); // or empty sketch
    }
  };

  return (
    <select value={selected || ""} onChange={handleChange}>
      <option value="">Select a project</option>
      {projects.map((p) => (
        <option key={p.id} value={p.id}>
          {p.name}
        </option>
      ))}
    </select>
  );
}