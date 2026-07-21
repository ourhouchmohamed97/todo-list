let nextId = 1;

export function createTodo({
  title,
  description = "",
  dueDate = "",
  priority = "low",
  notes = "",
  checklist = [],
  projectId,
  id = null,
  complete = false,
}) {
  return {
    id: id ?? `todo-${nextId++}`,
    title,
    description,
    dueDate,
    priority, // "low" | "medium" | "high"
    notes,
    checklist, // [{ text, done }]
    projectId,
    complete,
  };
}

// Keep the id counter ahead of anything restored from storage so new
// todos never collide with ids loaded from localStorage.
export function syncTodoIdCounter(todos) {
  const max = todos.reduce((acc, todo) => {
    const match = /^todo-(\d+)$/.exec(todo.id);
    return match ? Math.max(acc, Number(match[1])) : acc;
  }, 0);
  nextId = Math.max(nextId, max + 1);
}
