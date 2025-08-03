// src/api.js

const API_BASE = "http://localhost:8000/api";

export async function getProjects() {
  const res = await fetch(`${API_BASE}/projects/`);
  return res.json();
}

export async function getSketches() {
  const res = await fetch(`${API_BASE}/sketches/`);
  return res.json();
}

export async function saveSketch(projectId, data) {
  const res = await fetch(`${API_BASE}/sketches/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ project: projectId, data })
  });
  return res.json();
}