const BADGE_HUES = [352, 24, 44, 84, 152, 188, 212, 262, 292, 328];

function hueForName(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  return BADGE_HUES[Math.abs(hash) % BADGE_HUES.length];
}

export function renderSidebar(container, { projects, todos, activeProjectId }, handlers) {
  container.innerHTML = "";

  const heading = document.createElement("h1");
  heading.className = "app-title";
  heading.innerHTML = `Todo<span>List</span>`;
  container.appendChild(heading);

  const projectList = document.createElement("ul");
  projectList.className = "project-list";

  projects.forEach((project) => {
    const count = todos.filter((t) => t.projectId === project.id && !t.complete).length;

    const item = document.createElement("li");
    item.className = "project-item";
    if (project.id === activeProjectId) item.classList.add("active");
    item.dataset.projectId = project.id;

    const badge = document.createElement("span");
    badge.className = "project-badge";
    badge.style.setProperty("--badge-hue", hueForName(project.name));
    badge.textContent = project.name.trim().charAt(0).toUpperCase() || "?";
    item.appendChild(badge);

    const nameSpan = document.createElement("span");
    nameSpan.className = "project-name";
    nameSpan.textContent = project.name;

    const countSpan = document.createElement("span");
    countSpan.className = "project-count";
    countSpan.textContent = count;

    item.appendChild(nameSpan);
    item.appendChild(countSpan);

    // Default project can't be deleted.
    if (project.id !== "project-default") {
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "project-delete-btn";
      deleteBtn.setAttribute("aria-label", `Delete project ${project.name}`);
      deleteBtn.textContent = "\u00D7";
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        handlers.onDeleteProject(project.id);
      });
      item.appendChild(deleteBtn);
    }

    item.addEventListener("click", () => handlers.onSelectProject(project.id));
    projectList.appendChild(item);
  });

  container.appendChild(projectList);

  const addProjectBtn = document.createElement("button");
  addProjectBtn.className = "add-project-btn";
  addProjectBtn.textContent = "+ Add Project";
  addProjectBtn.addEventListener("click", handlers.onAddProject);
  container.appendChild(addProjectBtn);
}
