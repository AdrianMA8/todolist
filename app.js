// --- Selección de elementos del DOM ---
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");

// --- Guardar en localStorage ---
function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent, // texto de la tarea
      done: li.classList.contains("done") // si está completada
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// --- Crear tarea ---
function createTask(text, done = false) {
  const li = document.createElement("li");
  li.textContent = text;

  // botón eliminar
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
    saveTasks();
  });
  li.appendChild(deleteBtn);

  // marcar como completada
  if (done) li.classList.add("done");
  li.addEventListener("click", () => {
    li.classList.toggle("done");
    saveTasks();
  });

  taskList.appendChild(li);
}

// --- Añadir tarea desde input ---
function addTask() {
  const text = input.value.trim();
  if (text !== "") {
    createTask(text);
    input.value = "";
    saveTasks();
  }
}

// --- Limpiar toda la lista ---
function clearTasks() {
  taskList.innerHTML = "";
  saveTasks();
}

// --- Cargar lista desde localStorage ---
function loadTasks() {
  const data = localStorage.getItem("tasks");
  if (data) {
    const tasks = JSON.parse(data);
    tasks.forEach(task => createTask(task.text, task.done));
  }
}

// --- Eventos ---
addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearTasks);

// Permitir añadir tarea con la tecla Enter
input.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// --- Al cargar la página ---
loadTasks();