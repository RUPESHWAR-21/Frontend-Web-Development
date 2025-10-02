document.addEventListener('DOMContentLoaded', () => {
    const taskTitleInput = document.getElementById('task-title');
    const taskDateInput = document.getElementById('task-date');
    const taskTimeInput = document.getElementById('task-time');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // Load tasks from local storage
    let tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];

    const saveTasks = () => {
        localStorage.setItem('studyTasks', JSON.stringify(tasks));
    };

    const renderTasks = () => {
        taskList.innerHTML = ''; // Clear the current list
        tasks.sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));
        
        if (tasks.length === 0) {
            taskList.innerHTML = '<p style="text-align: center; color: #888;">No tasks added yet. Start planning!</p>';
            return;
        }

        tasks.forEach((task, index) => {
            const taskItem = document.createElement('div');
            taskItem.classList.add('task-item');
            if (task.completed) {
                taskItem.classList.add('completed');
            }

            taskItem.innerHTML = `
                <div class="task-text">
                    <div class="task-title">${task.title}</div>
                    <div class="task-details">Due: ${task.date} at ${task.time}</div>
                </div>
                <div class="task-actions">
                    <button class="complete-btn" data-index="${index}">${task.completed ? 'Undo' : 'Complete'}</button>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </div>
            `;
            taskList.appendChild(taskItem);
        });
    };

    const addTask = () => {
        const title = taskTitleInput.value.trim();
        const date = taskDateInput.value;
        const time = taskTimeInput.value;

        if (title && date && time) {
            const newTask = {
                id: Date.now(),
                title: title,
                date: date,
                time: time,
                completed: false
            };
            tasks.push(newTask);
            saveTasks();
            renderTasks();
            
            // Clear inputs
            taskTitleInput.value = '';
            taskDateInput.value = '';
            taskTimeInput.value = '';
        } else {
            alert('Please fill in all fields.');
        }
    };

    const handleTaskActions = (e) => {
        const target = e.target;
        const index = target.dataset.index;

        if (target.classList.contains('complete-btn')) {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        } else if (target.classList.contains('delete-btn')) {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        }
    };

    // Event Listeners
    addTaskBtn.addEventListener('click', addTask);
    taskList.addEventListener('click', handleTaskActions);

    // Initial render
    renderTasks();
});