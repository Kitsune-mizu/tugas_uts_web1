// Ekspor Excel
document.getElementById('downloadExcel').addEventListener('click', () => {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.table_to_sheet(document.getElementById('laporanTable'));
    XLSX.utils.book_append_sheet(wb, ws, 'Laporan');
    XLSX.writeFile(wb, 'Laporan_Pemesanan.xlsx');
});

// Ekspor PDF
document.getElementById('downloadPDF').addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text('Laporan Pemesanan - Toko Buku Online', 14, 15);
    doc.autoTable({
        html: '#laporanTable',
        startY: 25,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [90, 150, 255] },
    });
    doc.save('Laporan_Pemesanan.pdf');
});

document.addEventListener('DOMContentLoaded', function () {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const role = currentUser.role;

    // Ambil semua elemen nav
    const navDashboard = document.querySelector('nav .fa-home').parentElement;
    const navKatalog = document.querySelector('nav .fa-boxes').parentElement;
    const navPemesanan = document.querySelector('nav .fa-shopping-cart').parentElement;
    const navTracking = document.querySelector('nav .fa-truck').parentElement;
    const navLaporan = document.querySelector('nav .fa-chart-bar').parentElement;
    const navHistory = document.querySelector('nav .fa-history').parentElement;

    // Reset display semua nav
    [navDashboard, navKatalog, navPemesanan, navTracking, navLaporan, navHistory].forEach(nav => {
        if (nav) nav.style.display = 'none';
    });

    if (role === "Admin") {
        // Admin lihat: Dashboard, Katalog, Tracking, Laporan
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navLaporan) navLaporan.style.display = 'inline-flex';
        // Admin tidak lihat Pemesanan & History
        if (navPemesanan) navPemesanan.style.display = 'none';
        if (navHistory) navHistory.style.display = 'none';
    } else if (role === "User") {
        // User lihat: Dashboard, Katalog, Tracking, History
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navHistory) navHistory.style.display = 'inline-flex';
        // User tidak lihat Laporan & Pemesanan hanya muncul sesuai halaman
        if (navLaporan) navLaporan.style.display = 'none';
        if (navPemesanan) navPemesanan.style.display = 'inline-flex'; // Kalau ada halaman pemesanan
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

