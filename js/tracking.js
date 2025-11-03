// Fungsi untuk mencari tracking
document.getElementById('searchTracking').addEventListener('click', function () {
    const trackingNumber = document.getElementById('trackingNumber').value.trim();
    const resultContainer = document.getElementById('trackingResult');

    if (!trackingNumber) {
        alert('Masukkan nomor DO terlebih dahulu!');
        return;
    }

    // Cari data tracking
    const trackingData = dataTracking[trackingNumber];

    if (!trackingData) {
        resultContainer.innerHTML = `
                    <div class="no-result error">
                        <i class="fas fa-exclamation-circle"></i>
                        <p>Nomor DO <strong>${trackingNumber}</strong> tidak ditemukan</p>
                    </div>
                `;
        return;
    }

    // Render hasil tracking
    let statusClass = '';
    if (trackingData.status === 'Dikirim') {
        statusClass = 'status-sent';
    } else if (trackingData.status === 'Dalam Perjalanan') {
        statusClass = 'status-in-transit';
    } else if (trackingData.status === 'Selesai') {
        statusClass = 'status-delivered';
    }

    let progressHTML = '';
    if (trackingData.status === 'Dalam Perjalanan') {
        progressHTML = `
                    <div class="progress-bar">
                        <div class="progress" style="width: 50%"></div>
                    </div>
                `;
    } else if (trackingData.status === 'Dikirim') {
        progressHTML = `
                    <div class="progress-bar">
                        <div class="progress" style="width: 100%"></div>
                    </div>
                `;
    }

    let journeyHTML = '';
    trackingData.perjalanan.forEach(journey => {
        journeyHTML += `
                    <div class="journey-item">
                        <div class="journey-time">${journey.waktu}</div>
                        <div class="journey-dot"></div>
                        <div class="journey-description">${journey.keterangan}</div>
                    </div>
                `;
    });

    resultContainer.innerHTML = `
                <div class="tracking-details">
                    <div class="tracking-header">
                        <h3>Informasi Pengiriman</h3>
                        <div class="status-badge ${statusClass}">${trackingData.status}</div>
                    </div>
                    
                    <div class="tracking-info">
                        <div class="info-item">
                            <label>Nomor DO:</label>
                            <span>${trackingData.nomorDO}</span>
                        </div>
                        <div class="info-item">
                            <label>Nama Pemesan:</label>
                            <span>${trackingData.nama}</span>
                        </div>
                        <div class="info-item">
                            <label>Ekspedisi:</label>
                            <span>${trackingData.ekspedisi}</span>
                        </div>
                        <div class="info-item">
                            <label>Tanggal Kirim:</label>
                            <span>${trackingData.tanggalKirim}</span>
                        </div>
                        <div class="info-item">
                            <label>Jenis Paket:</label>
                            <span>${trackingData.paket}</span>
                        </div>
                        <div class="info-item">
                            <label>Total Pembayaran:</label>
                            <span>${trackingData.total}</span>
                        </div>
                    </div>
                    
                    ${progressHTML}
                    
                    <div class="journey-timeline">
                        <h4>Riwayat Perjalanan</h4>
                        <div class="journey-list">
                            ${journeyHTML}
                        </div>
                    </div>
                </div>
            `;
});

document.addEventListener('DOMContentLoaded', function () {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const role = currentUser.role;

    // Ambil semua elemen navbar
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
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navLaporan) navLaporan.style.display = 'inline-flex';
    } else if (role === "User") {
        if (navDashboard) navDashboard.style.display = 'inline-flex';
        if (navKatalog) navKatalog.style.display = 'inline-flex';
        if (navTracking) navTracking.style.display = 'inline-flex';
        if (navHistory) navHistory.style.display = 'inline-flex';
        if (navPemesanan) navPemesanan.style.display = 'inline-flex';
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
