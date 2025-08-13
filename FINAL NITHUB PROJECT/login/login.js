function authenticateUser(event) {
    event.preventDefault(); // Prevent the default form submission

    // Get the values from the input fields
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Basic client-side authentication
    if (username === 'admin' && password === 'password') {
        // Store login status in localStorage
        localStorage.setItem('loggedIn', 'true');
        // Redirect to homepage.html
        window.location.href = '../study-hub/study-hub.html';
    } else {
        alert('Invalid username or password');
    }
}
function authenticateUser(event) {
event.preventDefault(); // Prevent the default form submission

// Get the values from the input fields
const username = document.getElementById('username').value;
const password = document.getElementById('password').value;

// Basic client-side authentication
if (username === 'admin' && password === 'password') {
// Store login status in localStorage
localStorage.setItem('loggedIn', 'true');
// Redirect to homepage.html
window.location.href = '../study-hub/study-hub.html';
} else {
alert('Invalid username or password');
}
}
