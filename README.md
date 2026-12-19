# TaskFlow

A task manager that runs in the browser, written in plain HTML, CSS and JavaScript. You can add tasks, give each one a priority, tick them off and filter the list. Everything is saved in the browser, so your tasks are still there when you come back.

**Live demo:** https://YOURUSERNAME.github.io/taskflow-app/

<p align="center">
  <img src="screenshot-light.png" width="48%" alt="TaskFlow in light mode" />
  <img src="screenshot-dark.png" width="48%" alt="TaskFlow in dark mode" />
</p>

## Features

- Add tasks with a Low, Medium or High priority
- Mark tasks as done or delete them
- Filter by All, Active or Done
- Counter showing how many tasks are left
- Clear all completed tasks at once
- Light and dark theme, remembered between visits
- Responsive layout for phone and desktop

## Technologies

- HTML5
- CSS3 (custom properties, grid, flexbox)
- JavaScript (DOM, events, `localStorage`)

## Run locally

1. Clone the repository or download it as a ZIP file.
2. Open the folder in VS Code.
3. Open `index.html` with the Live Server extension, or directly in a browser.

```bash
git clone https://github.com/YOURUSERNAME/taskflow-app.git
```

## How it works

Tasks are stored as objects in one array:

```js
{ id: 1734567890123, text: "Python assignment", priority: "high", done: false }
```

Whenever a task is added, ticked or deleted, the array is updated, saved to `localStorage` and the list is drawn again by the `render()` function. Clicks on the list are handled by a single event listener on the `<ul>`, and task text is inserted with `textContent` so that typed HTML is never executed.

## Project structure

```
taskflow-app/
├── index.html
├── style.css
├── script.js
├── screenshot-light.png
├── screenshot-dark.png
└── README.md
```

## Planned improvements

- Due dates
- Editing a task after it is added
- Drag and drop to reorder tasks

## Author

Muhammad Ali, BS Artificial Intelligence student
[LinkedIn](https://www.linkedin.com/in/muhammad-ali-1375053b7) | [Email](mailto:Meerali699@gmail.com)
