// Theme Toggle Functionality
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    
    // Store theme preference in localStorage
    localStorage.setItem('theme', newTheme);
}

// Load saved theme on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
});

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all navigation links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Optional: You can add page content switching logic here
            // For example:
            // updateMainContent(this.textContent);
        });
    });
});

// Optional: Function to update main content based on navigation
function updateMainContent(section) {
    const mainContent = document.querySelector('.main-content');
    
    // You can customize this function to show different content
    // based on the selected navigation item
    switch(section.toLowerCase()) {
        case 'home':
            // Show dashboard content (default)
            break;
        case 'users':
            // Show users management content
            break;
        case 'settings':
            // Show settings content
            break;
        default:
            // Show default dashboard
            break;
    }
}

// Smooth scroll functionality (if needed for future enhancements)
function smoothScroll(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Optional: Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Toggle theme with Ctrl+Shift+T
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        toggleTheme();
    }
});