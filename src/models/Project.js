let nextId = 1;

export function createProject(name, id = null) {
  return {
    id: id ?? `project-${nextId++}`,
    name,
    todoIds: [],
  };
}

export function syncProjectIdCounter(projects) {
  const max = projects.reduce((acc, project) => {
    const match = /^project-(\d+)$/.exec(project.id);
    return match ? Math.max(acc, Number(match[1])) : acc;
  }, 0);
  nextId = Math.max(nextId, max + 1);
}
