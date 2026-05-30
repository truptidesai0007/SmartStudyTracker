// State and Data management
let tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
let currentFilter = 'all';
let myChart;

// Dynamic Quote Engine Database
const quotes = [
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Action is the foundational key to all success.", author: "Pablo Picasso" }
];

// Document Selectors
const taskForm = document.getElementById('task-form');
const taskTitleInput = document.getElementById('task-title');
const taskDeadlineInput = document.getElementById('task-deadline');
const taskList = document.getElementById('task-list');

const completedTasksEl = document.getElementById('completed-tasks');
const pendingTasksEl = document.getElementById('pending-tasks');
const progressBar = document.getElementById('progress-bar');
const progressPercentage = document.getElementById('progress-percentage');
const filterBtns = document.querySelectorAll('.filter-btn');

// App initialization life-cycle
document.addEventListener('DOMContentLoaded', () => {
    displayRandomQuote();
    initChart();
    renderApp();
    setupFilters();
});

// Pick and execute random motivational quote allocation
function displayRandomQuote() {
    const randomIdx = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIdx];
    document.getElementById('quote-text').innerText = `"${selectedQuote.text}"`;
    document.getElementById('quote-author').innerText = `— ${selectedQuote.author}`;
}

// Chart initialization using ChartJS configuration context
function initChart() {
    const ctx = document.getElementById('statusChart').getContext('2d');
    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'Pending'],
            datasets: [{
                data: [0, 0],
                backgroundColor: ['#10b981', '#f59e0b'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { boxWidth: 12, font: { size: 11 } }
                }
            },
            cutout: '70%'
        }
    });
}

// Intercept form creation mechanics
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newTask = {
        id: Date.now().toString(),
        title: taskTitleInput.value.trim(),
        deadline: taskDeadlineInput.value,
        completed: false
    };

    tasks.push(newTask);
    saveAndRender();
    taskForm.reset();
});

// Configure filter listeners
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderTasks();
        });
    });
}

// Global scope action modifiers managed via structural item hooks
window.toggleTask = function(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveAndRender();
};

window.deleteTask = function(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
};

function saveAndRender() {
    localStorage.setItem('studyTasks', JSON.stringify(tasks));
    renderApp();
}

function renderApp() {
    renderTasks();
    updateDashboard();
}

// Process loop mapping structural array values to dynamic lists
function renderTasks() {
    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'completed') return task.completed;
        if (currentFilter === 'pending') return !task.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding: 1.5rem; font-size:0.9rem;">No tasks found.</p>`;
        return;
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
        const formattedDate = new Date(task.deadline).toLocaleDateString(undefined, dateOptions);

        li.innerHTML = `
            <div class="task-details">
                <span class="task-title">${task.title}</span>
                <span class="task-deadline"><i class="fa-regular fa-calendar"></i> Due: ${formattedDate}</span>
            </div>
            <div class="task-actions">
                <button class="action-btn btn-complete" onclick="toggleTask('${task.id}')" title="${task.completed ? 'Mark Pending' : 'Mark Complete'}">
                    <i class="${task.completed ? 'fa-solid fa-circle-xmark' : 'fa-solid fa-circle-check'}"></i>
                </button>
                <button class="action-btn btn-delete" onclick="deleteTask('${task.id}')" title="Delete Task">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// Compute metrics loop updates data states globally across metrics targets
function updateDashboard() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;
    
    progressBar.style.width = `${percent}%`;
    progressPercentage.textContent = `${percent}%`;

    // Direct dynamic injection mutations to ChartJS instance wrapper
    if (myChart) {
        myChart.data.datasets[0].data = [completed, pending];
        myChart.update();
    }
}