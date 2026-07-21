import { formatDisplayDate, isOverdue } from "./date";

export function renderTodos(container, { project, todos }, handlers) {
  container.innerHTML = "";

  const header = document.createElement("div");
  header.className = "todos-header";

  const title = document.createElement("h2");
  title.textContent = project ? project.name : "No project selected";
  header.appendChild(title);

  const addTodoBtn = document.createElement("button");
  addTodoBtn.className = "add-todo-btn";
  addTodoBtn.textContent = "+ Add Todo";
  addTodoBtn.disabled = !project;
  addTodoBtn.addEventListener("click", handlers.onAddTodo);
  header.appendChild(addTodoBtn);

  container.appendChild(header);

  const list = document.createElement("ul");
  list.className = "todo-list";

  if (!project) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Select or create a project to get started.";
    container.appendChild(empty);
    return;
  }

  if (todos.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No todos yet. Add one to get started!";
    container.appendChild(empty);
    return;
  }

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = `todo-item priority-${todo.priority}`;
    if (todo.complete) item.classList.add("complete");
    if (isOverdue(todo.dueDate, todo.complete)) item.classList.add("overdue");
    item.dataset.todoId = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.complete;
    checkbox.addEventListener("change", () => handlers.onToggleComplete(todo.id));

    const main = document.createElement("div");
    main.className = "todo-main";
    main.addEventListener("click", () => handlers.onExpandTodo(todo.id));

    const titleEl = document.createElement("span");
    titleEl.className = "todo-title";
    titleEl.textContent = todo.title;

    const dueEl = document.createElement("span");
    dueEl.className = "todo-due";
    dueEl.textContent = formatDisplayDate(todo.dueDate);

    main.appendChild(titleEl);
    main.appendChild(dueEl);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "todo-delete-btn";
    deleteBtn.setAttribute("aria-label", `Delete ${todo.title}`);
    deleteBtn.textContent = "\u00D7";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      handlers.onDeleteTodo(todo.id);
    });

    item.appendChild(checkbox);
    item.appendChild(main);
    item.appendChild(deleteBtn);
    list.appendChild(item);
  });

  container.appendChild(list);
}
