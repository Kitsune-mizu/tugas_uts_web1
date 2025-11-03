document.addEventListener('DOMContentLoaded', function () {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const role = currentUser.role;

    // Kontrol tombol tambah buku berdasarkan role
    const addBtn = document.getElementById('addBookBtn');
    if (role !== "Admin" && addBtn) {
        addBtn.style.display = 'none'; // sembunyikan untuk User
    }

    // Render buku dari data.js
    function renderBooks() {
        const bookGrid = document.getElementById('bookGrid');
        bookGrid.innerHTML = '';

        dataKatalogBuku.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                    <div class="book-cover">
                        <img src="${book.cover}" alt="${book.namaBarang}">
                    </div>
                    <div class="book-info">
                        <h3>${book.namaBarang}</h3>
                        <p><strong>Kode:</strong> ${book.kodeBarang}</p>
                        <p><strong>Jenis:</strong> ${book.jenisBarang}</p>
                        <p><strong>Edisi:</strong> ${book.edisi}</p>
                        <p><strong>Stok:</strong> ${book.stok}</p>
                        <p><strong>Harga:</strong> ${book.harga}</p>
                    </div>
                `;
            bookGrid.appendChild(bookCard);
        });
    }

    renderBooks();

    // Modal functionality
    const modal = document.getElementById('addBookModal');
    const closeBtn = document.getElementsByClassName('close')[0];

    if (addBtn) {
        addBtn.onclick = function () {
            modal.style.display = 'block';
        }
    }

    closeBtn.onclick = function () {
        modal.style.display = 'none';
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }

    // Form submission untuk menambah buku
    document.getElementById('addBookForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const newBook = {
            kodeBarang: document.getElementById('kodeBarang').value,
            namaBarang: document.getElementById('namaBarang').value,
            jenisBarang: document.getElementById('jenisBarang').value,
            edisi: document.getElementById('edisi').value,
            stok: parseInt(document.getElementById('stok').value),
            harga: document.getElementById('harga').value,
            cover: document.getElementById('cover').value
        };

        dataKatalogBuku.push(newBook);
        renderBooks();
        modal.style.display = 'none';
        document.getElementById('addBookForm').reset();

        alert('Buku berhasil ditambahkan!');
    });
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

    // Tombol Tambah Buku hanya untuk Admin
    const addBtn = document.getElementById('addBookBtn');
    if (role !== "Admin" && addBtn) {
        addBtn.style.display = 'none';
    }
});
