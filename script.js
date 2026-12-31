
// Task Data
const tasks = [
    {
        id: 1,
        title: "Complete HTML Assignment",
        category: "Development",
        completed: true
    },
    {
        id: 2,
        title: "Learn CSS Flexbox",
        category: "Learning",
        completed: true
    },
    {
        id: 3,
        title: "Practice JavaScript",
        category: "Development",
        completed: false
    },
    {
        id: 4,
        title: "Build a Responsive Website",
        category: "Project",
        completed: false
    },
    {
        id: 5,
        title: "Learn JavaScript DOM",
        category: "Learning",
        completed: false
    },
    {
        id: 6,
        title: "Upload Project to GitHub",
        category: "Project",
        completed: true
    },
    {
        id: 7,
        title: "Practice JavaScript Functions",
        category: "Learning",
        completed: false
    }
];

// HTML Elements
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Update Dashboard Counts
function updateDashboard() {
    const completed = tasks.filter(task => task.completed).length;

    const pending = tasks.length - completed;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}

// Display Tasks
function displayTasks() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            task.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    taskList.innerHTML = "";

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <p class="no-tasks">No tasks found!</p>
        `;
        return;
    }

    filteredTasks.forEach(task => {
        const taskElement = document.createElement("div");

        taskElement.className = "task-item";

        taskElement.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <p>${task.category}</p>
                <p>${task.completed ? "✓ Completed" : "Pending"}</p>
            </div>

            <button onclick="toggleTask(${task.id})">
                ${task.completed ? "Mark Pending" : "Mark Completed"}
            </button>
        `;

        taskList.appendChild(taskElement);
    });
}

// Change Task Status
function toggleTask(id) {
    const selectedTask = tasks.find(task => task.id === id);

    if (selectedTask) {
        selectedTask.completed = !selectedTask.completed;
    }

    updateDashboard();
    displayTasks();
}

// Search Event
searchInput.addEventListener("input", displayTasks);

// Filter Event
categoryFilter.addEventListener("change", displayTasks);

// Initial Display
updateDashboard();
displayTasks();
