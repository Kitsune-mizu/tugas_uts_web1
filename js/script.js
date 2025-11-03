// form login
document.addEventListener('DOMContentLoaded', function () {
    const forgotPassword = document.getElementById('forgotPassword');
    const registerLink = document.getElementById('register');
    const forgotModal = document.getElementById('forgotModal');
    const registerModal = document.getElementById('registerModal');

    // Forgot password modal
    if (forgotPassword && forgotModal) {
        forgotPassword.addEventListener('click', function (e) {
            e.preventDefault();
            forgotModal.style.display = 'block';
        });
    }

    // Register modal
    if (registerLink && registerModal) {
        registerLink.addEventListener('click', function (e) {
            e.preventDefault();
            registerModal.style.display = 'block';
        });
    }

    // Close modals
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(button => {
        button.addEventListener('click', function () {
            this.closest('.modal').style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function (e) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Register form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleRegister();
        });
    }

    // Forgot password form submission
    const forgotForm = document.getElementById('forgotForm');
    if (forgotForm) {
        forgotForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleForgotPassword();
        });
    }

    setupFloatingLabels();
    setupLoadingScreen();
});

function handleLogin() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const rememberMe = document.getElementById('rememberMe').checked;

    document.querySelectorAll('.error-text').forEach(el => el.remove());
    emailInput.classList.remove('input-error');
    passwordInput.classList.remove('input-error');

    if (!email || !password) {
        if (!email) showError(emailInput, "Email tidak boleh kosong");
        if (!password) showError(passwordInput, "Password tidak boleh kosong");
        return;
    }

    // Simulasi loading tombol
    const loginBtn = document.querySelector('.btn-login');
    loginBtn.classList.add('loading');

    // Cek data dari data.js
    setTimeout(() => {
        const user = dataPengguna.find(u => u.email === email && u.password === password);

        if (user) {
            // simpan status login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', JSON.stringify(user));

            // simpan email kalau remember aktif
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('savedEmail', email);
            } else {
                localStorage.removeItem('rememberMe');
                localStorage.removeItem('savedEmail');
            }

            // Redirect ke dashboard
            window.location.href = 'dashboard.html';
        } else {
            // login gagal
            showError(emailInput, "Email atau password salah");
            showError(passwordInput, " ");
            loginBtn.classList.remove('loading');
        }
    }, 1000);
}

function showError(input, message) {
    input.classList.add('input-error');
    const error = document.createElement('span');
    error.classList.add('error-text');
    error.textContent = message;
    input.parentElement.appendChild(error);
}

function handleRegister() {
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Password dan konfirmasi password tidak sama!');
        return;
    }

    const existingUser = dataPengguna.find(u => u.email === email);
    if (existingUser) {
        alert('Email sudah terdaftar!');
        return;
    }

    const newUser = {
        id: dataPengguna.length + 1,
        nama: fullName,
        email: email,
        password: password
    };

    dataPengguna.push(newUser);

    alert('Pendaftaran berhasil! Silakan login.');
    document.getElementById('registerModal').style.display = 'none';
    document.getElementById('registerForm').reset();
}

function handleForgotPassword() {
    const email = document.getElementById('resetEmail').value;

    const user = dataPengguna.find(u => u.email === email);

    if (user) {
        alert('Link reset password telah dikirim ke email Anda!');
        document.getElementById('forgotModal').style.display = 'none';
        document.getElementById('forgotForm').reset();
    } else {
        alert('Email tidak terdaftar!');
    }
}

const rememberMeChecked = localStorage.getItem('rememberMe') === 'true';
if (rememberMeChecked) {
    const savedEmail = localStorage.getItem('savedEmail') || '';
    document.getElementById('email').value = savedEmail;
    document.getElementById('rememberMe').checked = true;
}

function setupFloatingLabels() {
    const floatingInputs = document.querySelectorAll('.form-group.floating input');

    floatingInputs.forEach(input => {
        const parent = input.parentElement;

        if (input.value.trim() !== "") {
            parent.classList.add('focused');
        }

        input.addEventListener('focus', function () {
            parent.classList.add('focused');
        });

        input.addEventListener('blur', function () {
            if (this.value.trim() === "") {
                parent.classList.remove('focused');
            }
        });
    });

    setTimeout(() => {
        floatingInputs.forEach(input => {
            if (input.value.trim() !== "") {
                input.parentElement.classList.add('focused');
            }
        });
    }, 500);
}

function setupLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');

    if (loadingScreen) {
        window.addEventListener('load', function () {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 400);
            }, 1000);
        });
    }
}

document.getElementById('logout').addEventListener('click', function(e){
    e.preventDefault();
    if(confirm("Yakin ingin logout?")) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
});

