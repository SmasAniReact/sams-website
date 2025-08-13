// script.js

document.getElementById('goal-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const goal = document.getElementById('goal').value;
    const targetDate = document.getElementById('target-date').value;
    const progress = document.getElementById('progress').value;
    
    const editing = document.querySelector('.editing');
    if (editing) {
        updateGoal(editing, goal, targetDate, progress);
        editing.classList.remove('editing');
    } else {
        addGoal(goal, targetDate, progress);
    }

    displayMotivationalMessage(progress);
    document.getElementById('goal-form').reset();
});

function addGoal(goal, targetDate, progress) {
    const goalsContainer = document.getElementById('goals-container');

    const goalElement = document.createElement('div');
    goalElement.className = 'goal';
    
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.width = `${progress}%`;

    goalElement.innerHTML = `
        <h3>${goal}</h3>
        <p>Target Date: ${targetDate}</p>
        <p>Progress: <span class="progress-text">${progress}</span>%</p>
    `;

    goalElement.appendChild(progressBar);

    // Add Edit and Delete buttons
    const editButton = document.createElement('button');
    editButton.className = 'edit-btn';
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', function() {
        editGoal(goalElement, goal, targetDate, progress);
    });
    
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', function() {
        deleteGoal(goalElement);
    });

    goalElement.appendChild(editButton);
    goalElement.appendChild(deleteButton);
    
    goalsContainer.appendChild(goalElement);
}

function editGoal(goalElement, goal, targetDate, progress) {
    // Fill the form with the existing data
    document.getElementById('goal').value = goal;
    document.getElementById('target-date').value = targetDate;
    document.getElementById('progress').value = progress;

    // Mark the goal element as being edited
    goalElement.classList.add('editing');
}

function updateGoal(goalElement, goal, targetDate, progress) {
    // Update the goal element with the new data
    goalElement.querySelector('h3').textContent = goal;
    goalElement.querySelector('p:nth-child(2)').textContent = `Target Date: ${targetDate}`;
    goalElement.querySelector('.progress-text').textContent = progress;
    
    const progressBar = goalElement.querySelector('.progress-bar');
    progressBar.style.width = `${progress}%`;

    displayMotivationalMessage(progress);
}

function deleteGoal(goalElement) {
    goalElement.remove();
}

function displayMotivationalMessage(progress) {
    const motivationContainer = document.getElementById('motivation');
    motivationContainer.innerHTML = ''; // Clear previous message

    let message = '';

    if (progress == 0) {
        message = "Let's get started!";
    } else if (progress <= 50) {
        message = "You're making progress, keep going!";
    } else if (progress < 100) {
        message = "You're more than halfway there!";
    } else {
        message = "Congratulations! You've achieved your goal!";
    }

    motivationContainer.innerHTML = `<p>${message}</p>`;
}
const myVariable=100;
myVariable
