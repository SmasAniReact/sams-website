function checkLoginStatus() {
    // Check if the user is logged in
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn !== 'true') {
        // Redirect to about.html if not logged in
        window.location.href = './login/login.html';
    }
}

function logout() {
    // Clear login status and redirect to about.html
    localStorage.removeItem('loggedIn');
    window.location.href = 'login.html';
}

window.onload = checkLoginStatus; // Check login status when the page loads

const toggleBtn = document.getElementById('toggle-btn');
const body = document.body;


toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    // Optional: Change button text based on mode
    if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = 'Switch to Light Mode';
       
    } else {
        toggleBtn.textContent = 'Switch to Dark Mode';
    }
});
