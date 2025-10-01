const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const filterStatus = document.getElementById("filterStatus");
const todoBody = document.getElementById("todoBody");
const deleteAllBtn = document.getElementById("deleteAll");

let tasks = [];

// Tambah task
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  const date = dateInput.value;
  if (!text || !date) return;

  tasks.push({
    id: Date.now(),
    text,
    date,
    status: "Process"
  });

  todoForm.reset();
  renderTasks();
});

// Render tabel
function renderTasks() {
  todoBody.innerHTML = "";

  const filter = filterStatus.value;
  const filtered = tasks.filter(t => filter === "All" || t.status === filter);

  if (filtered.length === 0) {
    todoBody.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  filtered.forEach((t, index) => {
    const row = document.createElement("tr");

    // Task
    const tdTask = document.createElement("td");
    tdTask.textContent = t.text;

    // Due Date
    const tdDate = document.createElement("td");
    tdDate.textContent = t.date;

    // Status
    const tdStatus = document.createElement("td");
    const statusSelect = document.createElement("select");
    ["Process", "Done"].forEach(opt => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent = opt;
      if (t.status === opt) option.selected = true;
      statusSelect.appendChild(option);
    });
    statusSelect.addEventListener("change", () => {
      tasks[index].status = statusSelect.value;
      renderTasks();
    });
    tdStatus.appendChild(statusSelect);

    // Actions
    const tdActions = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "action-btn edit";
    editBtn.addEventListener("click", () => enableEditRow(row, index));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "action-btn delete";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    tdActions.appendChild(editBtn);
    tdActions.appendChild(deleteBtn);

    row.appendChild(tdTask);
    row.appendChild(tdDate);
    row.appendChild(tdStatus);
    row.appendChild(tdActions);

    todoBody.appendChild(row);
  });
}

// Fungsi untuk ubah row jadi mode edit
function enableEditRow(row, index) {
  const task = tasks[index];

  row.innerHTML = `
    <td><input type="text" id="editText" value="${task.text}"></td>
    <td><input type="date" id="editDate" value="${task.date}"></td>
    <td>
      <select id="editStatus">
        <option value="Process" ${task.status === "Process" ? "selected" : ""}>Process</option>
        <option value="Done" ${task.status === "Done" ? "selected" : ""}>Done</option>
      </select>
    </td>
    <td>
      <button class="action-btn save">Save</button>
      <button class="action-btn cancel">Cancel</button>
    </td>
  `;

  // Save
  row.querySelector(".save").addEventListener("click", () => {
    const newText = row.querySelector("#editText").value.trim();
    const newDate = row.querySelector("#editDate").value;
    const newStatus = row.querySelector("#editStatus").value;

    if (newText && newDate) {
      tasks[index].text = newText;
      tasks[index].date = newDate;
      tasks[index].status = newStatus;
      renderTasks();
    }
  });

  // Cancel
  row.querySelector(".cancel").addEventListener("click", () => renderTasks());
}

// Delete semua
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Yakin hapus semua task?")) {
    tasks = [];
    renderTasks();
  }
});

// Filter
filterStatus.addEventListener("change", renderTasks);

// Initial render
renderTasks();