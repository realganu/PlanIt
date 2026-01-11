const API = "http://localhost:5000/tasks";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks
async function loadTasks() {
    const res = await fetch(API);
    const tasks = await res.json();

    taskList.innerHTML = "";

     tasks.forEach(task => {
            const li = document.createElement("li");

            const text = document.createElement("span");
            text.className = "task-text";
            text.textContent = task.name;

            if (task.completed)
                li.classList.add("completed");

            // Toggle complete when clicking the text (not the buttons)
            text.addEventListener("click", async (e) => {
                 e.stopPropagation();
                 await fetch(`${API}/${task._id}`, { method: "PUT" });
                 loadTasks();
            });

            // Actions container (delete, etc.)
            const actions = document.createElement("div");
            actions.className = "task-actions";

            // Delete button
            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "icon-btn delete";
            delBtn.setAttribute("aria-label", "Delete task");
            delBtn.textContent = "X";
            delBtn.addEventListener("click", async (e) => {
                e.stopPropagation();
                if (!confirm('Delete this task?')) return;
                await fetch(`${API}/${task._id}`, { method: "DELETE"});
                loadTasks();
            });

            actions.appendChild(delBtn);

            li.appendChild(text);
            li.appendChild(actions);
            taskList.appendChild(li);
     });
}

// Add task
addBtn.addEventListener("click", async () => {
    const name = taskInput.value.trim();
    if (name === "") return;

    await fetch(API, {

        method: "POST",
        headers: { "Content-Type" : "application/json" },
        body: JSON.stringify({ name })

    });

    taskInput.value = "";
    loadTasks();

});

// Allow Enter to submit new task from the input
taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

loadTasks();