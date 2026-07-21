const PROJECTS_KEY = "todo-app.projects";
const TODOS_KEY = "todo-app.todos";
const ACTIVE_PROJECT_KEY = "todo-app.activeProjectId";

function isStorageAvailable() {
  try {
    const testKey = "__storage_test__";
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}

export function saveState({ projects, todos, activeProjectId }) {
  if (!isStorageAvailable()) return;
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    localStorage.setItem(ACTIVE_PROJECT_KEY, activeProjectId ?? "");
  } catch (e) {
    console.error("Failed to save to localStorage:", e);
  }
}

export function loadState() {
  if (!isStorageAvailable()) return null;

  try {
    const rawProjects = localStorage.getItem(PROJECTS_KEY);
    const rawTodos = localStorage.getItem(TODOS_KEY);
    const activeProjectId = localStorage.getItem(ACTIVE_PROJECT_KEY) || null;

    if (!rawProjects || !rawTodos) return null;

    const projects = JSON.parse(rawProjects);
    const todos = JSON.parse(rawTodos);

    if (!Array.isArray(projects) || !Array.isArray(todos)) return null;

    return { projects, todos, activeProjectId };
  } catch (e) {
    console.error("Failed to load from localStorage:", e);
    return null;
  }
}

export function clearState() {
  if (!isStorageAvailable()) return;
  localStorage.removeItem(PROJECTS_KEY);
  localStorage.removeItem(TODOS_KEY);
  localStorage.removeItem(ACTIVE_PROJECT_KEY);
}
