document.getElementById('addTaskBtn').addEventListener('click', function() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
        addTask(taskText);
        taskInput.value = ''; // Clear input field
    }
});

function addTask(taskText) {
    const taskList = document.getElementById('taskList');
    
    // Create a new list item
    const li = document.createElement('li');
    li.classList.add('task-item');

    // Add task text
    const taskContent = document.createElement('span');
    taskContent.textContent = taskText;
    li.appendChild(taskContent);

    // Add "Delete" button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', function() {
        li.remove();
    });
    li.appendChild(deleteBtn);

    // Add event to mark as completed
    li.addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    taskList.appendChild(li);
}
