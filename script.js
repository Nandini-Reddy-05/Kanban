let tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || [];

function saveTasks() {
    localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
}

function renderTasks() {
    document.querySelectorAll(".task-list").forEach(list => list.innerHTML = "");

    tasks.forEach(task => {
        const taskDiv = document.createElement("div");
        taskDiv.className = `task priority-${task.priority}`;
        taskDiv.textContent = task.text;
        taskDiv.draggable = true;
        taskDiv.dataset.id = task.id;

        taskDiv.addEventListener("dragstart", dragStart);

        const column = document.querySelector(`[data-status="${task.status}"] .task-list`);
        column.appendChild(taskDiv);
    });
}

function addTask(column) {
    const input = column.querySelector(".task-input");
    const priority = column.querySelector(".priority-select").value;
    const text = input.value.trim();

    if (!text) return;

    const newTask = {
        id: Date.now(),
        text,
        status: column.dataset.status,
        priority
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    input.value = "";
}

function dragStart(e) {
    e.dataTransfer.setData("id", e.target.dataset.id);
}

function dragOver(e) {
    e.preventDefault();
}

function dropTask(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("id");
    const task = tasks.find(t => t.id == id);
    task.status = this.parentElement.dataset.status;
    saveTasks();
    renderTasks();
}

document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        const column = this.parentElement;
        addTask(column);
    });
});

document.querySelectorAll(".task-list").forEach(list => {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("drop", dropTask);
});

renderTasks();
