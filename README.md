
# Task Manager – To-Do Application

A simple and interactive Task Manager application built with HTML, CSS, and Vanilla JavaScript.

The application allows users to manage their daily tasks by adding, editing, completing, deleting, and filtering tasks. All tasks are automatically saved in the browser using LocalStorage, so data remains available even after refreshing or reopening the page.

## Features

- **Add Tasks** – Create new tasks using the input field.
- **Edit Tasks** – Update the title of existing tasks.
- **Complete Tasks** – Mark tasks as completed or active.
- **Delete Tasks** – Remove tasks from the list.
- **Filter Tasks** – Display tasks based on their status:
  - All – Display all tasks.
  - Active – Display only unfinished tasks.
  - Done – Display completed tasks.
- **LocalStorage** – Automatically save tasks in the browser.
- **Dynamic Rendering** – Update the task list dynamically without refreshing the page.
- **Event Delegation** – Handle task actions using a single event listener.
- **Task Counter** – Display the number of remaining active tasks.

## Technologies Used

- HTML5 – Application structure.
- CSS3 – Styling and responsive layout.
- JavaScript (Vanilla JS) – Application logic and functionality.
- LocalStorage API – Persistent browser storage.

## Project Structure

```text
javascript-task-manager/
│
├── index.html       # Main HTML structure
├── style.css        # Application styling
├── script.js        # JavaScript functionality
└── README.md        # Project documentation
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/USERNAME/javascript-task-manager.git
```

### 2. Navigate to the Project Folder

```bash
cd javascript-task-manager
```

### 3. Run the Application

Open the `index.html` file in your browser.

Alternatively, you can use the Live Server extension in Visual Studio Code for a better development experience.

No additional dependencies or installations are required.

## JavaScript Concepts Practiced

This project was created to practice and improve fundamental JavaScript skills.

The main concepts used include:

- Variables and constants (`let`, `const`).
- JavaScript objects and arrays.
- Array methods:
  - `map()` – Dynamically generate HTML elements.
  - `filter()` – Filter and remove tasks.
  - `find()` – Find individual tasks by ID.
  - `push()` – Add new tasks to the array.
- DOM manipulation.
- Event listeners and event delegation.
- Conditional rendering.
- Template literals.
- JSON data handling.
- LocalStorage (`getItem()` and `setItem()`).
- Functions and application state management.

## Data Structure

Each task is stored as a JavaScript object containing three properties:

```javascript
{
    id: 1733664000000,
    title: "Learn JavaScript",
    completed: false
}
```

All task objects are stored in an array and saved in LocalStorage as JSON data.

## Future Improvements

Possible features and improvements for future development:

- [ ] Add task due dates and deadlines.
- [ ] Implement a search function.
- [ ] Add drag-and-drop task reordering.
- [ ] Improve the editing interface with a custom modal.
- [ ] Add task priority levels.
- [ ] Improve responsive design for mobile devices.
- [ ] Add task categories.

## Learning Objectives

The main goal of this project was to gain practical experience with Vanilla JavaScript and understand how to build an interactive web application without using external frameworks or libraries.

The project also provides practical experience with Git and GitHub version control.

## Author

**Matic Kerec**

GitHub: https://github.com/MaticKerec

---

*Built as a personal JavaScript learning project.*
