// theme.js
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');

    // Inisialisasi tema dari localStorage
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    document.body.className = savedTheme;

    if (themeToggle) {
        themeToggle.checked = savedTheme === 'dark-mode';
        themeToggle.addEventListener('change', () => {
            if (themeToggle.checked) {
                document.body.classList.replace('light-mode', 'dark-mode');
                localStorage.setItem('theme', 'dark-mode');
            } else {
                document.body.classList.replace('dark-mode', 'light-mode');
                localStorage.setItem('theme', 'light-mode');
            }
        });
    }

    // Optional: logout handler
    document.querySelectorAll('#logout').forEach(button => {
        button.addEventListener('click', e => {
            e.preventDefault();
            if (confirm('Apakah Anda yakin ingin logout?')) {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('currentUser');
                window.location.href = 'index.html';
            }
        });
    });
});
