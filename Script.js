const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

loadTasks();

// Add button
addBtn.addEventListener("click", addTask);

// Press Enter
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Add Task
function addTask() {

    let text = input.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    createTask(text, false);

    saveTasks();

    input.value = "";
}

// Create Task
function createTask(text, completed) {

    let li = document.createElement("li");

    if (completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `

        <div class="task">

            <div class="circle"></div>

            <span>${text}</span>

        </div>

        <div class="buttons">

            <button class="edit">✏️</button>

            <button class="delete">❌</button>

        </div>

    `;

    taskList.appendChild(li);

    // Complete Task
    li.querySelector(".circle").addEventListener("click", function () {

        li.classList.toggle("completed");

        saveTasks();

    });

    // Delete Task
    li.querySelector(".delete").addEventListener("click", function () {

        li.remove();

        saveTasks();

    });

    // Edit Task
    li.querySelector(".edit").addEventListener("click", function () {

        let span = li.querySelector("span");

        let updatedTask = prompt("Edit your task", span.innerText);

        if (updatedTask !== null && updatedTask.trim() !== "") {

            span.innerText = updatedTask;

            saveTasks();

        }

    });

}

// Save Tasks
function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (li) {

        tasks.push({

            text: li.querySelector("span").innerText,

            completed: li.classList.contains("completed")

        });

    });

    localStorage.setItem("todoList", JSON.stringify(tasks));

}

// Load Tasks
function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("todoList")) || [];

    tasks.forEach(function (task) {

        createTask(task.text, task.completed);

    });

}