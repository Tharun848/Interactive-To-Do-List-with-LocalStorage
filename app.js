// app.js
// State: every task lives in this one array.
// Task shape: { id: 1, text: "Buy milk", done: false }
var tasks = load();
var filter = "all";

var list = document.getElementById("list");
var form = document.getElementById("form");
var input = document.getElementById("text");

// Read tasks from localStorage. If the data is missing or corrupted, start empty.
function load() {
  try {
    var data = JSON.parse(localStorage.getItem("tasks"));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

// localStorage only stores text, so turn the array into a JSON string.
function save() {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (e) {}
}

// Rebuild the whole list from the array every time something changes.
function render() {
  list.innerHTML = "";

  var shown = tasks.filter(function (t) {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  shown.forEach(function (t) {
    var li = document.createElement("li");
    li.dataset.id = t.id;
    li.className = t.done ? "done" : "";

    var label = document.createElement("span");
    label.textContent = t.text; // textContent is safe against injected HTML

    var toggle = document.createElement("button");
    toggle.textContent = t.done ? "Undo" : "Done";
    toggle.dataset.action = "toggle";

    var del = document.createElement("button");
    del.textContent = "Delete";
    del.dataset.action = "delete";

    li.append(label, toggle, del);
    list.append(li);
  });

  if (!shown.length) {
    var empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = tasks.length
      ? "No tasks in this view."
      : "No tasks yet. Add your first one above.";
    list.append(empty);
  }

  var left = tasks.filter(function (t) { return !t.done; }).length;
  document.getElementById("count").textContent = left + " left";

  document.querySelectorAll("#filters button").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.dataset.filter === filter));
  });
}

// Add a task. Pressing Enter in the box also submits the form.
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var text = input.value.trim();
  if (!text) return; // ignore empty text
  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  save();
  render();
});

// Event delegation: one click listener on the list handles every button.
list.addEventListener("click", function (e) {
  var action = e.target.dataset.action;
  if (!action) return;
  var id = Number(e.target.closest("li").dataset.id);

  if (action === "delete") {
    tasks = tasks.filter(function (t) { return t.id !== id; });
  }
  if (action === "toggle") {
    tasks.forEach(function (t) {
      if (t.id === id) t.done = !t.done;
    });
  }
  save();
  render();
});

// Filter buttons: All, Active, Done.
document.getElementById("filters").addEventListener("click", function (e) {
  if (!e.target.dataset.filter) return;
  filter = e.target.dataset.filter;
  render();
});

// Remove every finished task.
document.getElementById("clear").addEventListener("click", function () {
  tasks = tasks.filter(function (t) { return !t.done; });
  save();
  render();
});

render();
