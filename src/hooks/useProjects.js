import { useEffect, useState } from "react";
import { projects as backupProjects } from "../data/projects";

// Several sections use the projects, but they're only fetched once per page visit.
let request;

function fetchProjects() {
  request ??= fetch("/api/projects", { signal: AbortSignal.timeout(8000) }).then((response) => {
    if (!response.ok) throw new Error(`API error ${response.status}`);
    return response.json();
  });
  return request;
}

// Show the backup projects straight away, then swap in the database's if they differ.
export function useProjects() {
  const [projects, setProjects] = useState(backupProjects);

  useEffect(() => {
    let active = true;

    fetchProjects()
      .then((data) => {
        if (!active) return;
        setProjects((current) => (JSON.stringify(current) === JSON.stringify(data) ? current : data));
      })
      .catch(() => {
        // API offline or too slow: the visitor simply keeps seeing the backup projects.
      });

    return () => {
      active = false;
    };
  }, []);

  return projects;
}

// Swap "{projects}" in a piece of text for the real number of projects.
export function withProjectCount(text, projects) {
  return text.replace("{projects}", projects.length);
}
