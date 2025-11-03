const searchInput = document.getElementById('searchHistory');
const historyList = document.getElementById('historyList');
searchInput.addEventListener('input', () => {
    const filter = searchInput.value.toLowerCase();
    for (const item of historyList.children) {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(filter) ? '' : 'none';
    }
});


document.addEventListener('DOMContentLoaded', function () {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const role = currentUser.role;

    // Ambil elemen navbar
    const navDashboard = document.querySelector('nav .fa-home').parentElement;
    const navKatalog = document.querySelector('nav .fa-boxes').parentElement;
    const navPemesanan = document.querySelector('nav .fa-shopping-cart').parentElement;
    const navTracking = document.querySelector('nav .fa-truck').parentElement;
    const navLaporan = document.querySelector('nav .fa-chart-bar').parentElement;
    const navHistory = document.querySelector('nav .fa-history').parentElement;

    // Sembunyikan semua nav terlebih dahulu
    [navDashboard, navKatalog, navPemesanan, navTracking, navLaporan, navHistory].forEach(nav => {
        if (nav) nav.style.display = 'none';
    });

    if (role === "Admin") {
        // Admin: Dashboard, Tracking, Laporan, Katalog
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navLaporan) navLaporan.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
    } else if (role === "User") {
        // User: Dashboard, Pemesanan, Tracking, History, Katalog
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navPemesanan) navPemesanan.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navHistory) navHistory.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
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

    // Search History
    const searchInput = document.getElementById('searchHistory');
    const historyList = document.getElementById('historyList');
    searchInput.addEventListener('input', () => {
        const filter = searchInput.value.toLowerCase();
        for (const item of historyList.children) {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(filter) ? '' : 'none';
        }
    });
});
