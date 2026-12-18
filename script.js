// TIMER
let timeLeft = 0;
let timerInterval = null;

const timerDisplay = document.getElementById("timer");
const minutesInput = document.getElementById("minutes");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateTimer() {
const minutes = Math.floor(timeLeft / 60);
const seconds = timeLeft % 60;

timerDisplay.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

startBtn.addEventListener("click", function () {
if (timerInterval !== null) return;

if (timeLeft <= 0) {
    const minutes = Number(minutesInput.value);

    if (!Number.isInteger(minutes) || minutes < 1) {
        alert("Please enter a valid number of minutes!");
        return;
    }

    timeLeft = minutes * 60;
    updateTimer();
}

timerInterval = setInterval(function () {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        alert("Great job! Study session completed!");
    }
}, 1000);
});

pauseBtn.addEventListener("click", function () {
clearInterval(timerInterval);
timerInterval = null;
});

resetBtn.addEventListener("click", function () {
clearInterval(timerInterval);
timerInterval = null;
timeLeft = 0;
updateTimer();
});

// TASKS
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");
const completedList = document.getElementById("completedList");

const completedCount = document.getElementById("completedCount");

const emptyTasks = document.getElementById("emptyTasks");
const emptyCompleted = document.getElementById("emptyCompleted");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function saveTasks() {
localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

// SUCCESS SOUND
function playSuccessSound() {
const sound = new Audio("sounds/success.mp3");

sound.play().catch(function (error) {
    console.log("Sound could not play:", error);
});
}

// Render tasks
function renderTasks() {
taskList.innerHTML = "";
completedList.innerHTML = "";

const pendingTasks = tasks.filter(task => !task.completed);
const doneTasks = tasks.filter(task => task.completed);

completedCount.textContent = doneTasks.length;

emptyTasks.style.display =
    pendingTasks.length === 0 ? "block" : "none";

emptyCompleted.style.display =
    doneTasks.length === 0 ? "block" : "none";

tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const span = document.createElement("span");
    span.textContent = task.name;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    checkbox.addEventListener("change", function () {
        task.completed = checkbox.checked;

        if (task.completed) {
            playSuccessSound();
        }

        saveTasks();
        renderTasks();
    });

    deleteBtn.addEventListener("click", function () {
        tasks = tasks.filter(item => item.id !== task.id);
        saveTasks();
        renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    if (task.completed) {
        completedList.appendChild(li);
    } else {
        taskList.appendChild(li);
    }
});
}

// Add new task
function addTask() {
const taskName = taskInput.value.trim();

if (taskName === "") {
    alert("Please write a task first!");
    return;
}

tasks.push({
    id: Date.now(),
    name: taskName,
    completed: false
});

taskInput.value = "";

saveTasks();
renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
if (event.key === "Enter") {
addTask();
}
});