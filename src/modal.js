import { todayISO } from "./date";

function getModalRoot() {
  return document.getElementById("modal-root");
}

export function closeModal() {
  const root = getModalRoot();
  root.innerHTML = "";
  root.classList.remove("open");
}

function openOverlay(contentEl) {
  const root = getModalRoot();
  root.innerHTML = "";

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  const box = document.createElement("div");
  box.className = "modal-box";
  box.appendChild(contentEl);

  overlay.appendChild(box);
  root.appendChild(overlay);
  root.classList.add("open");
}

export function openTodoModal(todo, onSubmit) {
  const isEdit = Boolean(todo);
  const form = document.createElement("form");
  form.className = "todo-form";

  form.innerHTML = `
    <h2>${isEdit ? "Edit Todo" : "New Todo"}</h2>

    <label>
      Title
      <input type="text" name="title" required maxlength="100" value="${escapeAttr(todo?.title ?? "")}" />
    </label>

    <label>
      Description
      <textarea name="description" rows="3">${escapeHtml(todo?.description ?? "")}</textarea>
    </label>

    <div class="form-row">
      <label>
        Due Date
        <input type="date" name="dueDate" value="${escapeAttr(todo?.dueDate ?? todayISO())}" />
      </label>

      <label>
        Priority
        <select name="priority">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
    </div>

    <label>
      Notes
      <textarea name="notes" rows="2">${escapeHtml(todo?.notes ?? "")}</textarea>
    </label>

    <div class="form-actions">
      <button type="button" class="btn-cancel">Cancel</button>
      <button type="submit" class="btn-save">${isEdit ? "Save Changes" : "Add Todo"}</button>
    </div>
  `;

  const prioritySelect = form.querySelector("select[name='priority']");
  prioritySelect.value = todo?.priority ?? "low";

  form.querySelector(".btn-cancel").addEventListener("click", closeModal);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = {
      title: formData.get("title").trim(),
      description: formData.get("description").trim(),
      dueDate: formData.get("dueDate"),
      priority: formData.get("priority"),
      notes: formData.get("notes").trim(),
    };
    if (!data.title) return;
    onSubmit(data);
    closeModal();
  });

  openOverlay(form);
  form.querySelector("input[name='title']").focus();
}

export function openProjectModal(onSubmit) {
  const form = document.createElement("form");
  form.className = "project-form";

  form.innerHTML = `
    <h2>New Project</h2>
    <label>
      Project Name
      <input type="text" name="name" required maxlength="50" />
    </label>
    <div class="form-actions">
      <button type="button" class="btn-cancel">Cancel</button>
      <button type="submit" class="btn-save">Create</button>
    </div>
  `;

  form.querySelector(".btn-cancel").addEventListener("click", closeModal);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = new FormData(form).get("name").trim();
    if (!name) return;
    onSubmit(name);
    closeModal();
  });

  openOverlay(form);
  form.querySelector("input[name='name']").focus();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, "&quot;");
}
