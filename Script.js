let tasks = [];
function renderTasks() {
  const tbody = document.getElementById("taskBody");
  tbody.innerHTML = "";
  if (tasks.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6">No tasks added yet</td></tr>`;
    return;
  }
  tasks.forEach((task, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${task.title}</td>
      <td>${task.start}</td>
      <td>${task.end}</td>
      <td>
        ${
          task.importance === "High"
            ? `<span class="priority-high">High</span>`
            : task.importance === "Medium"
            ? `<span class="priority-medium">Medium</span>`
            : `<span class="priority-low">Low</span>`
        }
      </td>
      <td><span class="status">${task.currentStatus}</span></td>
      <td>
        <button class="action-btn edit-btn" onclick="editTask(${index})">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}
function addTask() {
  const title = document.getElementById("title").value;
  const importance = document.getElementById("importance").value;
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;
  if (title === "" || start === "" || end === "") {
    alert("All fields are required!");
    return;
  }
  tasks.push({ title, importance, start, end, currentStatus: "In Progress" });
  renderTasks();
  document.getElementById("title").value = "";
  document.getElementById("importance").value = "Medium";
  document.getElementById("start").value = "";
  document.getElementById("end").value = "";
}
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}
function editTask(index) {
  const task = tasks[index];
  document.getElementById("title").value = task.title;
  document.getElementById("importance").value = task.importance;
  document.getElementById("start").value = task.start;
  document.getElementById("end").value = task.end;
  deleteTask(index);
}
document.getElementById("addBtn").addEventListener("click", addTask);
renderTasks();
