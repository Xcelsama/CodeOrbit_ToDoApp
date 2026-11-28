 # To-Do List Web App

A simple to-do list built with plain HTML, CSS and JavaScript. Add tasks, edit them and delete them, and your list is still there when you reload the page.

Built for Task 2 of the CodeOrbit Tech Full Stack Development Internship (Batch 3).

**Live demo:** [add your hosted link here]

## Screenshots

![Image of Interface](demo.png)


## Features

- Add a task with the input box and the **Add Task** button
- An alert stops you from adding an empty task or one made only of spaces
- Edit a task: the **Edit** button opens a box with the current text. Cancelling or leaving it blank keeps the old task
- Delete a task with its own **Delete** button
- Tasks are saved in the browser with localStorage, so they come back after a refresh
- Dark red interface that adjusts to small screens

## Task requirements

| Requirement | How it is met |
| --- | --- |
| Add, edit and delete tasks | Add Task, Edit and Delete buttons |
| HTML, CSS and JavaScript frontend | Plain HTML, CSS and JavaScript, no frameworks |
| Tasks persist on reload | Saved with localStorage |
| Clean, easy-to-use interface | One input, one list, three buttons, responsive layout |

## Built with

- HTML for the page structure
- CSS for the layout and styling
- JavaScript for the behaviour, with no libraries or frameworks

## How it works

Each task is a list item (`li`) that holds a `span` with the task text and two buttons, Edit and Delete. The `span` keeps the words separate, so editing the text never removes the buttons. Four pieces of code in `app.js` do the work:

- `createTask(text)` builds one task row and adds it to the list
- `saveTasks()` reads every task on the page and stores the list in localStorage as JSON
- `loadTasks()` runs when the page opens, reads the saved list and builds a row for each task
- The Add button checks the input, calls `createTask`, clears the box and saves

Saving runs after every add, edit and delete, so the stored list always matches the page.

## Run it locally

1. Download or clone this repository
2. Open the `CodeOrbit_ToDoApp` folder
3. Open `index.html` in your browser

No installation or build step is needed.

## Project structure

```
CodeOrbit_ToDoApp/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
└── README.md
```



## Author

Excel Amadi

- Portfolio: https://xcelsama.is-a.dev/
- GitHub: https://github.com/Xcelsama
