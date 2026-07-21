import { createProject, syncProjectIdCounter } from "../models/Project";
import { createTodo, syncTodoIdCounter } from "../models/Todo";
import { saveState, loadState } from "../storage";
import { renderSidebar } from "../sidebar";
import { renderTodos } from "../todos";
import { openTodoModal, openProjectModal, closeModal } from "../modal";

let projects = [];
let todos = [];
let activeProjectId = null;

function persist() {
  saveState({ projects, todos, activeProjectId });
}

function render() {
  const sidebarEl = document.getElementById("sidebar");
  const todosEl = document.getElementById("todos-panel");

  renderSidebar(
    sidebarEl,
    { projects, todos, activeProjectId },
    {
      onSelectProject: selectProject,
      onAddProject: handleAddProject,
      onDeleteProject: handleDeleteProject,
    }
  );

  const activeProject = projects.find((p) => p.id === activeProjectId) || null;
  const projectTodos = activeProject
    ? todos.filter((t) => t.projectId === activeProject.id)
    : [];

  renderTodos(
    todosEl,
    { project: activeProject, todos: projectTodos },
    {
      onAddTodo: handleAddTodo,
      onExpandTodo: handleExpandTodo,
      onDeleteTodo: handleDeleteTodo,
      onToggleComplete: handleToggleComplete,
    }
  );
}

function selectProject(projectId) {
  activeProjectId = projectId;
  persist();
  render();
}

function handleAddProject() {
  openProjectModal((name) => {
    const project = createProject(name);
    projects.push(project);
    activeProjectId = project.id;
    persist();
    render();
  });
}

function handleDeleteProject(projectId) {
  if (projectId === "project-default") return;
  projects = projects.filter((p) => p.id !== projectId);
  todos = todos.filter((t) => t.projectId !== projectId);
  if (activeProjectId === projectId) {
    activeProjectId = projects[0]?.id ?? null;
  }
  persist();
  render();
}

function handleAddTodo() {
  if (!activeProjectId) return;
  openTodoModal(null, (data) => {
    const todo = createTodo({ ...data, projectId: activeProjectId });
    todos.push(todo);
    persist();
    render();
  });
}

function handleExpandTodo(todoId) {
  const todo = todos.find((t) => t.id === todoId);
  if (!todo) return;
  openTodoModal(todo, (data) => {
    Object.assign(todo, data);
    persist();
    render();
  });
}

function handleDeleteTodo(todoId) {
  todos = todos.filter((t) => t.id !== todoId);
  persist();
  render();
}

function handleToggleComplete(todoId) {
  const todo = todos.find((t) => t.id === todoId);
  if (!todo) return;
  todo.complete = !todo.complete;
  persist();
  render();
}

function seedDefaultState() {
  const defaultProject = createProject("Default", "project-default");
  projects = [defaultProject];
  todos = [
    createTodo({
      title: "Welcome to your Todo List!",
      description: "Click a todo to see and edit its details.",
      dueDate: "",
      priority: "medium",
      projectId: defaultProject.id,
    }),
  ];
  activeProjectId = defaultProject.id;
}

export function initializeApp() {
  const stored = loadState();

  if (stored && stored.projects.length > 0) {
    projects = stored.projects;
    todos = stored.todos;
    activeProjectId = stored.activeProjectId || stored.projects[0].id;
    syncProjectIdCounter(projects);
    syncTodoIdCounter(todos);
  } else {
    seedDefaultState();
    persist();
  }

  // Close the modal on Escape from anywhere in the app.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  render();
}
