
# Task Manager REST API

## Project Description
A simple Task Manager application built using Node.js, Express.js, HTML, CSS and JavaScript.

Users can add tasks, view tasks, mark tasks as completed and delete tasks.

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- JSON file storage

## Project Features
- Add new tasks
- View all tasks
- Mark tasks as completed
- Delete tasks
- Validate blank task titles
- Save tasks permanently in a JSON file

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Get all tasks |
| POST | /tasks | Add a task |
| PATCH | /tasks/:id | Update task |
| DELETE | /tasks/:id | Delete a task |

## Installation and Setup

1. Install Node.js.
2. Clone this repository.
3. Open the project folder in VS Code.
4. Run:

   npm install

5. Start the server:

   node server.js

6. Open http://localhost:3000 in your browser.

## Data Storage
Tasks are stored in data/tasks.json.
The JSON file preserves task data after server restart.

## Testing Evidence
Add screenshots showing:
- Task creation
- Task completion
- Task deletion
- Blank title validation
- Data persistence after server restart

## Limitations
- No login or authentication.
- Uses a local JSON file instead of a database.
- Designed for a simple task management application.