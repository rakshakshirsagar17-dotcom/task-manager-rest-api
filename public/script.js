
// Load all tasks when page opens
async function loadTasks() {
    const response = await fetch("/tasks");
    const tasks = await response.json();

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const title = document.createElement("span");
        title.textContent = task.title;

        if (task.completed) {
            title.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = () => updateTask(task.id, checkbox.checked);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.onclick = () => deleteTask(task.id);

        li.append(checkbox, title, deleteButton);
        taskList.appendChild(li);
    });
}

// Add new task
async function addTask() {
    const input = document.getElementById("taskInput");
    const error = document.getElementById("error");

    const title = input.value.trim();

    if (title === "") {
        error.textContent = "Please enter a task";
        return;
    }

    const response = await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: title })
    });

    if (!response.ok) {
        error.textContent = "Unable to add task";
        return;
    }

    error.textContent = "";
    input.value = "";
    loadTasks();
}

// Update task completion
async function updateTask(id, completed) {
    await fetch("/tasks/" + id, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ completed: completed })
    });

    loadTasks();
}

// Delete task
async function deleteTask(id) {
    await fetch("/tasks/" + id, {
        method: "DELETE"
    });

    loadTasks();
}

// Load tasks when page opens
loadTasks();
