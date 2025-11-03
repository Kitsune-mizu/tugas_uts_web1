// Update greeting berdasarkan waktu
function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();
    const timeElement = document.getElementById('currentTime');
    const greetingElement = document.getElementById('greeting');

    timeElement.textContent = now.toLocaleString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    if (hour < 12) {
        greetingElement.textContent = 'Selamat Pagi!';
    } else if (hour < 18) {
        greetingElement.textContent = 'Selamat Siang!';
    } else {
        greetingElement.textContent = 'Selamat Malam!';
    }
}

updateGreeting();
setInterval(updateGreeting, 60000);


document.addEventListener('DOMContentLoaded', function () {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const role = currentUser.role;

    // Navbar
    const navDashboard = document.querySelector('nav .fa-home').parentElement;
    const navKatalog = document.querySelector('nav .fa-boxes').parentElement;
    const navPemesanan = document.querySelector('nav .fa-shopping-cart').parentElement;
    const navTracking = document.querySelector('nav .fa-truck').parentElement;
    const navLaporan = document.querySelector('nav .fa-chart-bar').parentElement;
    const navHistory = document.querySelector('nav .fa-history').parentElement;

    // Sembunyikan semua nav dulu
    [navDashboard, navKatalog, navPemesanan, navTracking, navLaporan, navHistory].forEach(nav => {
        if (nav) nav.style.display = 'none';
    });

    if (role === "Admin") {
        // Admin lihat: Dashboard, Tracking, Laporan, Katalog
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navLaporan) navLaporan.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
    } else if (role === "User") {
        // User lihat: Dashboard, Pemesanan, Tracking, History, Katalog
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navPemesanan) navPemesanan.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navHistory) navHistory.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
    }

    // Card Dashboard
    const cardPemesanan = document.getElementById('cardPemesanan');
    const cardTracking = document.getElementById('cardTracking');
    const cardLaporan = document.getElementById('cardLaporan');
    const cardKatalog = document.getElementById('cardKatalog');

    // Sembunyikan semua card dulu
    [cardPemesanan, cardTracking, cardLaporan, cardKatalog].forEach(card => {
        if (card) card.style.display = 'none';
    });

    if (role === "Admin") {
        if (cardTracking) cardTracking.style.display = 'block';
        if (cardLaporan) cardLaporan.style.display = 'block';
        if (cardKatalog) cardKatalog.style.display = 'block';
    } else if (role === "User") {
        if (cardPemesanan) cardPemesanan.style.display = 'block';
        if (cardTracking) cardTracking.style.display = 'block';
        if (cardKatalog) cardKatalog.style.display = 'block';
        // Jika ada cardHistory, tambahkan disini
    }

    // Logout
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});

