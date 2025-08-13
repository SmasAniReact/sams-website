// script.js

// Event listener for scheduling group study session
document.getElementById('group-study-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const sessionName = document.getElementById('session-name').value;
    const sessionDate = document.getElementById('session-date').value;
    const sessionTime = document.getElementById('session-time').value;
    const participantEmails = document.getElementById('participant-emails').value.split(',');

    // Functionality to send invitations via email or generate a unique link (placeholder)
    sendInvitations(sessionName, sessionDate, sessionTime, participantEmails);
    alert('Group study session scheduled! Invitations sent.');
    
    // Clear the form
    document.getElementById('group-study-form').reset();
});

function sendInvitations(sessionName, sessionDate, sessionTime, participantEmails) {
    // Placeholder: You would typically integrate with an email API or generate a unique link for sharing
    console.log('Session Name:', sessionName);
    console.log('Date:', sessionDate);
    console.log('Time:', sessionTime);
    console.log('Inviting:', participantEmails);
}

// Chat functionality
document.getElementById('chat-form').addEventListener('submit', function(event) { 
    event.preventDefault();
    
    const chatMessage = document.getElementById('chat-message').value;
    const chatWindow = document.getElementById('chat-window');

    // Append the message to the chat window
    const messageElement = document.createElement('div');
    messageElement.textContent = `You: ${chatMessage}`;
    chatWindow.appendChild(messageElement);
    
    // Scroll to the bottom of the chat window
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // Clear the chat input
    document.getElementById('chat-form').reset();
});

// File sharing functionality
document.getElementById('file-upload-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const fileInput = document.getElementById('file-upload');
    const sharedFiles = document.getElementById('shared-files');

    // Assuming the file gets uploaded successfully (for simplicity)
    const file = fileInput.files[0];
    if (file) {
        const fileElement = document.createElement('div');
        fileElement.innerHTML = `<a href="#" download="${file.name}">${file.name}</a>`;
        sharedFiles.appendChild(fileElement);
        
        alert('File shared successfully!');
    }

    // Clear the file input
    document.getElementById('file-upload-form').reset();
});
let constantVaraible="my name is samuel"
console.log(constantVaraible)


