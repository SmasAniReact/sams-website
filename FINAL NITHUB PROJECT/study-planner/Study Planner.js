document.getElementById('study-plan-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const subject = document.getElementById('subject').value;
    const topic = document.getElementById('topic').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    
    const editing = document.querySelector('.editing');
    if (editing) {
        editing.innerHTML = `
            <strong>${date}</strong><br>
            ${time}<br>
            ${subject}: ${topic}<br>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;
        editing.classList.remove('editing');
    } else {
        addStudySession(subject, topic, date, time);
    }
// Clear the form
    document.getElementById('study-plan-form').reset();
});

function addStudySession(subject, topic, date, time) {
    const calendar = document.getElementById('calendar');

    const session = document.createElement('div');
    session.className = 'day';
    session.draggable = true;
    session.innerHTML = `
        <strong>${date}</strong><br>
        ${time}<br>
        ${subject}: ${topic}<br>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    `;
    
    session.addEventListener('dragstart', dragStart);
    session.addEventListener('dragover', dragOver);
    session.addEventListener('drop', drop);
    
    // Event listeners for edit and delete buttons
    session.querySelector('.edit-btn').addEventListener('click', function() {
        editStudySession(session, subject, topic, date, time);
    });
    session.querySelector('.delete-btn').addEventListener('click', function() {
        deleteStudySession(session);
    });

    calendar.appendChild(session);
}

function editStudySession(session, subject, topic, date, time) {
    // Fill the form with the existing data
    document.getElementById('subject').value = subject;
    document.getElementById('topic').value = topic;
    document.getElementById('date').value = date;
    document.getElementById('time').value = time;
    
    // Mark the session as being edited
    session.classList.add('editing');
}

function deleteStudySession(session) {
    session.remove();
}

// Existing drag-and-drop functions
function dragStart(event) {
    event.dataTransfer.setData('text/plain', event.target.innerHTML);
    event.target.classList.add('dragging');
}

function dragOver(event) {
    event.preventDefault();
    event.target.classList.add('drag-over');
}

function drop(event) {
    event.preventDefault();
    const draggingElement = document.querySelector('.dragging');
    draggingElement.classList.remove('dragging');
    event.target.innerHTML = event.dataTransfer.getData('text/plain');
    event.target.classList.remove('drag-over');
}

