document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('assignment-form');
    const assignmentList = document.getElementById('assignment-list');
    const enableNotificationsButton = document.getElementById('enable-notifications');

    // Request notification permission
    function requestNotificationPermission() {
        if (Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    console.log('Notification permission granted.');
                } else {
                    console.log('Notification permission denied.');
                }
            });
        } else if (Notification.permission === 'denied') {
            console.log('Notification permission denied.');
        } else {
            console.log('Notification permission already granted.');
        }
    }

    enableNotificationsButton.addEventListener('click', requestNotificationPermission);

    // Function to create an assignment element
    function createAssignmentElement(name, dueDate) {
        const assignmentDiv = document.createElement('div');
        assignmentDiv.className = 'assignment';

        const nameSpan = document.createElement('span');
        nameSpan.textContent = `${name} (Due: ${dueDate})`;

        const completeButton = document.createElement('button');
        completeButton.textContent = 'Mark as Completed';
        completeButton.onclick = () => {
            assignmentDiv.classList.toggle('completed');
        };

        assignmentDiv.appendChild(nameSpan);
        assignmentDiv.appendChild(completeButton);

        return assignmentDiv;
    }

    // Function to handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('assignment-name').value;
        const dueDate = document.getElementById('due-date').value;

        if (name && dueDate) {
            const assignmentElement = createAssignmentElement(name, dueDate);
            assignmentList.appendChild(assignmentElement);

            // Clear input fields
            form.reset();
        }
    });

    // Function to handle notifications
    function showNotification(title, body) {
        if (Notification.permission === 'granted') {
            new Notification(title, { body });
        }
    }

    function checkReminders() {
        const assignments = document.querySelectorAll('.assignment');
        const today = new Date();

        assignments.forEach(assignment => {
            const dueDateStr = assignment.querySelector('span').textContent.split(' (Due: ')[1].replace(')', '');
            const dueDate = new Date(dueDateStr);
            const timeDifference = dueDate - today;
            const daysUntilDue = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

            if (daysUntilDue === 1) {
                showNotification('Assignment Due Soon', `Reminder: ${assignment.querySelector('span').textContent} is due tomorrow!`);
            }
        });
    }

    // Check reminders every 24 hours
    setInterval(checkReminders, 24 * 10 * 100 * 1000);

    // Initial check
    checkReminders();
});
