const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("add-btn");
const taskList = document.getElementById("taskList");
const allTasks = document.getElementById("allTasks");
const doneTasks = document.getElementById("doneTasks");
const undoneTasks = document.getElementById("undoneTasks");
let tasks = [];

if (localStorage.getItem("tasks") != null) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
}

addButton.addEventListener("click", () => {

    let taskName = taskInput.value;

    if (taskName != "") {

        let task = {
            name: taskName,
            done: false
        };

        tasks.push(task);

        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        let span = document.createElement("span");
        span.textContent = task.name;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Usuń";


        checkbox.addEventListener("change", () => {

            task.done = checkbox.checked;

            if (task.done == true) {
                span.style.textDecoration = "line-through";
            } else {
                span.style.textDecoration = "none";
            }

            localStorage.setItem("tasks", JSON.stringify(tasks));

            doneTasks.textContent = 0;
            undoneTasks.textContent = 0;

            for (let i = 0; i < tasks.length; i++) {
                if (tasks[i].done == true) {
                    doneTasks.textContent++;
                } else {
                    undoneTasks.textContent++;
                }
            }

        });
        deleteButton.addEventListener("click", () => {

            tasks.splice(tasks.indexOf(task), 1);

            li.remove();

            localStorage.setItem("tasks", JSON.stringify(tasks));

            allTasks.textContent = tasks.length;

            doneTasks.textContent = 0;
            undoneTasks.textContent = 0;

            for (let i = 0; i < tasks.length; i++) {
                if (tasks[i].done == true) {
                    doneTasks.textContent++;
                } else {
                    undoneTasks.textContent++;
                }
            }

        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        allTasks.textContent = tasks.length;

        doneTasks.textContent = 0;
        undoneTasks.textContent = 0;

        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].done == true) {
                doneTasks.textContent++;
            } else {
                undoneTasks.textContent++;
            }
        }

        taskInput.value = "";

    }

});


tasks.forEach(task => {

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    let span = document.createElement("span");
    span.textContent = task.name;

    if (task.done == true) {
        span.style.textDecoration = "line-through";
    }

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Usuń";

    checkbox.addEventListener("change", () => {

        task.done = checkbox.checked;

        if (task.done == true) {
            span.style.textDecoration = "line-through";
        } else {
            span.style.textDecoration = "none";
        }

        localStorage.setItem("tasks", JSON.stringify(tasks));

        doneTasks.textContent = 0;
        undoneTasks.textContent = 0;

        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].done == true) {
                doneTasks.textContent++;
            } else {
                undoneTasks.textContent++;
            }
        }

    });

    deleteButton.addEventListener("click", () => {

        tasks.splice(tasks.indexOf(task), 1);

        li.remove();

        localStorage.setItem("tasks", JSON.stringify(tasks));

        allTasks.textContent = tasks.length;

        doneTasks.textContent = 0;
        undoneTasks.textContent = 0;

        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].done == true) {
                doneTasks.textContent++;
            } else {
                undoneTasks.textContent++;
            }
        }

    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

});

allTasks.textContent = tasks.length;

doneTasks.textContent = 0;
undoneTasks.textContent = 0;

for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done == true) {
        doneTasks.textContent++;
    } else {
        undoneTasks.textContent++;
    }
}

