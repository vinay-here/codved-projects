const input = document.getElementById("taskInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const timeEl = document.getElementById("time");
const greetingEl = document.getElementById("greeting");
const dateEl = document.getElementById("date");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Greeting + Time
function updateTime() {
  const now = new Date();

  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");

  timeEl.textContent = `${hours}:${minutes}`;

  if (hours < 12) greetingEl.textContent = "Good Morning 🌅";
  else if (hours < 18) greetingEl.textContent = "Good Afternoon ☀️";
  else greetingEl.textContent = "Good Evening 🌙";

  dateEl.textContent = "Date: " + now.toLocaleDateString();
}
setInterval(updateTime, 1000);
updateTime();

// Save
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render
function render() {
  list.innerHTML = "";

  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("completed");

    li.innerHTML = `
      <div class="circle" onclick="toggle(${i})"></div>
      <span class="task">${t.text}</span>
      <span class="delete" onclick="removeTask(${i})">🗑</span>
    `;

    list.appendChild(li);
  });
}

// Add
btn.onclick = () => {
  if (input.value.trim() === "") return;

  tasks.push({ text: input.value, done: false });
  input.value = "";

  save();
  render();
};

// Toggle
function toggle(i) {
  tasks[i].done = !tasks[i].done;
  save();
  render();
}

// Delete
function removeTask(i) {
  tasks.splice(i, 1);
  save();
  render();
}

// Enter key
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") btn.click();
});

render();
