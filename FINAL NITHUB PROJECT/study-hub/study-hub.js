document.getElementById('toggle-theme').addEventListener('click', function() {
    const body = document.body;
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const footer = document.querySelector('footer');
    const sections = document.querySelectorAll('section h2');
    const buttons = document.querySelectorAll('section a');
    
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        header.classList.remove('dark-mode');
        nav.classList.remove('dark-mode');
        footer.classList.remove('dark-mode');
        sections.forEach(section => section.classList.remove('dark-mode'));
        buttons.forEach(button => button.classList.remove('dark-mode'));
        localStorage.setItem('theme', 'light');
        this.textContent = 'Switch to Dark Mode';
    } else {
        body.classList.add('dark-mode');
        header.classList.add('dark-mode');
        nav.classList.add('dark-mode');
        footer.classList.add('dark-mode');
        sections.forEach(section => section.classList.add('dark-mode'));
        buttons.forEach(button => button.classList.add('dark-mode'));
        localStorage.setItem('theme', 'dark');
        this.textContent = 'Switch to Light Mode';
    }
});

// Load saved theme from localStorage
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const footer = document.querySelector('footer');
    const sections = document.querySelectorAll('section h2');
    const buttons = document.querySelectorAll('section a');
    const toggleButton = document.getElementById('toggle-theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        header.classList.add('dark-mode');
        nav.classList.add('dark-mode');
        footer.classList.add('dark-mode');
        sections.forEach(section => section.classList.add('dark-mode'));
        buttons.forEach(button => button.classList.add('dark-mode'));
        toggleButton.textContent = 'Switch to Light Mode';
    } else {
        toggleButton.textContent = 'Switch to Dark Mode';
    }
});


const
nnn