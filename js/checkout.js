// checkout
document.addEventListener('DOMContentLoaded', function () {
    let orderItems = [];
    let selectedBook = null;

    function formatCurrency(amount) {
        if (isNaN(amount)) amount = 0;
        return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    function populateBookList() {
        const bookList = document.getElementById('bookList');
        if (!bookList) return;

        bookList.innerHTML = '';
        dataKatalogBuku.forEach(book => {
            const div = document.createElement('div');
            div.classList.add('book-card');
            div.innerHTML = `
                <div class="book-image">
                    <img src="${book.cover || 'https://via.placeholder.com/60x80?text=Buku'}" alt="${book.namaBarang}">
                </div>
                <div class="book-info">
                    <h4>${book.namaBarang}</h4>
                    <p>${book.penulis || 'Penulis tidak diketahui'}</p>
                    <p><b>${formatCurrency(parseInt((book.harga || '').replace(/\D/g, '')))}</b></p>
                </div>
            `;
            div.addEventListener('click', () => {
                document.querySelectorAll('.book-card').forEach(b => b.classList.remove('selected'));
                div.classList.add('selected');
                selectedBook = book;
            });
            bookList.appendChild(div);
        });
    }

    // Render isi keranjang / pesanan
    function renderOrderItems() {
        const container = document.getElementById('orderItems');
        if (!container) return;

        if (orderItems.length === 0) {
            container.innerHTML = `
                <div class="empty-order">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Belum ada item dalam pesanan</p>
                </div>`;
            document.getElementById('subtotal').textContent = 'Rp 0';
            document.getElementById('discount').textContent = 'Rp 0';
            document.getElementById('shipping').textContent = 'Rp 0';
            document.getElementById('total').textContent = 'Rp 0';
            return;
        }

        let subtotal = 0;
        container.innerHTML = '';
        orderItems.forEach((item, i) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            container.innerHTML += `
                <div class="order-item">
                    <div class="item-text">
                        <h4>${item.name}</h4>
                        <p>${item.quantity} x ${formatCurrency(item.price)}</p>
                    </div>
                    <div>
                        <span><b>${formatCurrency(itemTotal)}</b></span>
                        <button class="remove-item" data-index="${i}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>`;
        });

        let discount = subtotal > 200000 ? subtotal * 0.1 : 0;
        let shipping = 15000;
        let total = subtotal - discount + shipping;

        document.getElementById('subtotal').textContent = formatCurrency(subtotal);
        document.getElementById('discount').textContent = formatCurrency(discount);
        document.getElementById('shipping').textContent = formatCurrency(shipping);
        document.getElementById('total').textContent = formatCurrency(total);

        // Tambah event remove item
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', e => {
                const index = e.target.closest('button').dataset.index;
                orderItems.splice(index, 1);
                renderOrderItems();
            });
        });
    }

    // Modal logic
    const modal = document.getElementById('addItemModal');
    const addItemBtn = document.getElementById('addItemBtn');

    if (addItemBtn && modal) {
        addItemBtn.addEventListener('click', function () {
            populateBookList();
            modal.style.display = 'flex';
        });

        // Tombol close
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                modal.style.display = 'none';
                selectedBook = null;
            });
        }

        // Klik di luar modal
        window.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                selectedBook = null;
            }
        });
    }

    // Tambah item ke pesanan
    const addToOrderBtn = document.getElementById('addToOrder');
    if (addToOrderBtn) {
        addToOrderBtn.addEventListener('click', function () {
            if (!selectedBook) return alert('Pilih buku terlebih dahulu!');
            const qtyInput = document.getElementById('quantity');
            const qty = parseInt(qtyInput.value);
            if (qty < 1) return alert('Jumlah minimal 1!');

            const hargaBersih = parseInt((selectedBook.harga || '').replace(/\D/g, '')) || 0;
            orderItems.push({
                name: selectedBook.namaBarang,
                price: hargaBersih,
                quantity: qty
            });
            modal.style.display = 'none';
            selectedBook = null;
            renderOrderItems();
        });
    }

    // Checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (orderItems.length === 0) return alert('Tambahkan item terlebih dahulu!');
            const payment = document.getElementById('paymentMethod').value;
            if (!payment) return alert('Pilih metode pembayaran!');
            alert('Pesanan berhasil dikonfirmasi dengan metode pembayaran: ' + payment);
            orderItems = [];
            renderOrderItems();
            checkoutForm.reset();
        });
    }

    renderOrderItems();
});

document.addEventListener('DOMContentLoaded', function () {
    // Ambil user dari localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html'; // redirect jika belum login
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

    // Sembunyikan semua nav dulu
    [navDashboard, navKatalog, navPemesanan, navTracking, navLaporan, navHistory].forEach(nav => {
        if(nav) nav.style.display = 'none';
    });

    if(role === "Admin") {
        // Admin lihat: Dashboard, Tracking, Laporan, Katalog
        if(navDashboard) navDashboard.style.display = 'inline-flex';
        if(navTracking) navTracking.style.display = 'inline-flex';
        if(navLaporan) navLaporan.style.display = 'inline-flex';
        if(navKatalog) navKatalog.style.display = 'inline-flex';
    } else if(role === "User") {
        // User lihat: Dashboard, Pemesanan, Tracking, History, Katalog
        if(navDashboard) navDashboard.style.display = 'inline-flex';
        if(navPemesanan) navPemesanan.style.display = 'inline-flex';
        if(navTracking) navTracking.style.display = 'inline-flex';
        if(navHistory) navHistory.style.display = 'inline-flex';
        if(navKatalog) navKatalog.style.display = 'inline-flex';
    }

    // Logout tetap berfungsi
    const logoutBtn = document.getElementById('logout');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', function(e){
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});
