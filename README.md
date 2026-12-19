# To-Do List with LocalStorage

A simple task manager built with HTML, CSS and JavaScript. Tasks can be added, marked done, deleted and filtered, and they are still there after the page is reloaded.

## Features

- Add a task with the Add task button or the Enter key
- Empty tasks are rejected
- Mark a task done or undo it
- Delete a task
- Filter by All, Active or Done
- Clear all completed tasks
- Counter shows how many tasks are left
- Data survives a page reload

## How data is saved and loaded

All tasks are kept in one array called `tasks`. Each task is an object like `{ id: 1, text: "Buy milk", done: false }`.

- Saving: `save()` turns the array into text with `JSON.stringify` and stores it in `localStorage` under the key `tasks`. It runs after every add, toggle, delete and clear.
- Loading: `load()` reads that text with `localStorage.getItem` and turns it back into an array with `JSON.parse`. It runs once when the page opens.
- Safety: `load()` is wrapped in `try/catch`, so if the stored data is corrupted the app starts with an empty list instead of breaking.
- Display: `render()` rebuilds the list from the array each time something changes. Task text is shown with `textContent`, never `innerHTML`, so typed text cannot inject code.

## Run it locally

Open the folder in VS Code and start it with the Live Server extension.

## Live app

Paste your GitHub Pages link here after you publish.
