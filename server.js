
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Read JSON data from the browser request
app.use(express.json());

// Show frontend files
app.use(express.static(path.join(__dirname, "public")));

// Location of our tasks file
const filePath = path.join(__dirname, "data", "tasks.json");

// Read tasks
function getTasks() {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

// Save tasks
function saveTasks(tasks) {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
}

// GET: Get all tasks
app.get("/tasks", (req, res) => {
    const tasks = getTasks();
    res.json(tasks);
});

// POST: Add new task
app.post("/tasks", (req, res) => {
    const title = req.body.title;

    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const tasks = getTasks();

    const newTask = {
        id: Date.now().toString(),
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);
    saveTasks(tasks);

    res.status(201).json(newTask);
});

// PATCH: Update task
app.patch("/tasks/:id", (req, res) => {
    const tasks = getTasks();

    const task = tasks.find(t => t.id === req.params.id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    if (typeof req.body.completed !== "boolean") {
        return res.status(400).json({
            message: "Completed must be true or false"
        });
    }

    task.completed = req.body.completed;

    saveTasks(tasks);

    res.json(task);
});

// DELETE: Remove task
app.delete("/tasks/:id", (req, res) => {
    const tasks = getTasks();

    const newTasks = tasks.filter(t => t.id !== req.params.id);

    if (tasks.length === newTasks.length) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    saveTasks(newTasks);

    res.json({
        message: "Task deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
