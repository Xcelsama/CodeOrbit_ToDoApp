const addButton = document.getElementById('add-task');
const taskInput = document.getElementById('new-task');
const taskList = document.getElementById('task-list');

function saveTasks() {
    const tasks = [];

    document.querySelectorAll('#task-list span').forEach(function(span) {
        tasks.push(span.textContent);
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function createTask(text) {
    const taskText = document.createElement('span');
    taskText.textContent = text;

    const newTask = document.createElement('li');
    newTask.appendChild(taskText);

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    newTask.appendChild(editBtn);
    editBtn.addEventListener('click', function() {
        const newTaskText = prompt('Edit task:', taskText.textContent);
        if (newTaskText === null || newTaskText.trim() === '') {
            return;
        }
        taskText.textContent = newTaskText;
        saveTasks();
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    newTask.appendChild(delBtn);
    delBtn.addEventListener('click', function() {
        newTask.remove();
        saveTasks();
    });

    taskList.appendChild(newTask);
}

function loadTasks() {
    const saved = localStorage.getItem('tasks');

    if (saved === null) {
        return;
    }

    const tasks = JSON.parse(saved);

    tasks.forEach(function(text) {
        createTask(text);
    });
}

addButton.addEventListener('click', function() {
    if (taskInput.value.trim() === '') {
        alert('Please enter a task before adding it to the list.');
        return;
    }

    createTask(taskInput.value);
    taskInput.value = '';
    saveTasks();
});

loadTasks();