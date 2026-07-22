/**
 * Orchestrator Utama Aplikasi (`main.js`)
 * Template Universal Login & Register Interaktif beserta CAPTCHA
 * 
 * File ini mengikat seluruh komponen, event listener, perpindahan tab, validasi form,
 * dan verifikasi CAPTCHA menjadi satu alur autentikasi yang utuh dan interaktif.
 */

import { Validator } from './core/validator.js';
import { AuthService } from './core/auth-service.js';
import { CaptchaEngine } from './components/captcha.js';
import { ThemeToggle } from './components/theme-toggle.js';
import { PasswordToggle } from './components/password-toggle.js';
import { ToastManager } from './components/toast.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inisialisasi Pengatur Tema & Toast & Toggle Password
  new ThemeToggle('themeToggleBtn');
  ToastManager.init();
  PasswordToggle.initAll();

  // 2. Inisialisasi CAPTCHA Engine
  const loginCaptcha = new CaptchaEngine(
    'captchaCanvas',
    'captchaInput',
    'captchaRefreshBtn',
    'captchaStatus',
    'captchaBox'
  );

  // 3. Tab Switcher (Masuk vs Daftar Baru)
  const authTabs = document.querySelectorAll('.auth-tab');
  const loginSection = document.getElementById('loginSection');
  const registerSection = document.getElementById('registerSection');

  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      // Aktifkan tab yang dipilih
      authTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Tampilkan form yang sesuai dengan transisi fade
      if (target === 'login') {
        registerSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
      } else {
        loginSection.classList.add('hidden');
        registerSection.classList.remove('hidden');
      }
    });
  });

  // 4. Modal Lupa Password (Open & Close)
  const forgotLink = document.getElementById('forgotPasswordLink');
  const forgotModal = document.getElementById('forgotPasswordModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const forgotForm = document.getElementById('forgotForm');

  if (forgotLink && forgotModal) {
    forgotLink.addEventListener('click', (e) => {
      e.preventDefault();
      forgotModal.classList.add('active');
    });
  }

  if (closeModalBtn && forgotModal) {
    closeModalBtn.addEventListener('click', () => {
      forgotModal.classList.remove('active');
    });

    forgotModal.addEventListener('click', (e) => {
      if (e.target === forgotModal) {
        forgotModal.classList.remove('active');
      }
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('forgotEmail');
      const submitBtn = forgotForm.querySelector('button[type="submit"]');

      Validator.clearAllErrors(forgotForm);

      if (!Validator.isValidEmail(emailInput.value)) {
        Validator.showError(emailInput, 'Format alamat email tidak valid');
        return;
      }

      try {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Mengirimkan Tautan...';
        
        const res = await AuthService.forgotPassword(emailInput.value);
        ToastManager.show('Tautan Terkirim!', res.message, 'success');
        forgotModal.classList.remove('active');
        emailInput.value = '';
      } catch (err) {
        ToastManager.show('Gagal Mengirim', err.message, 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Kirim Tautan Pemulihan';
      }
    });
  }

  // 5. Validasi Real-time & Password Strength Meter (Form Registrasi)
  const regPasswordInput = document.getElementById('regPassword');
  const regConfirmInput = document.getElementById('regConfirmPassword');
  const meterBars = document.querySelectorAll('.meter-bar');
  const meterTextEl = document.getElementById('meterText');

  if (regPasswordInput && meterBars.length > 0) {
    regPasswordInput.addEventListener('input', () => {
      const { score, label, color } = Validator.checkPasswordStrength(regPasswordInput.value);

      meterBars.forEach((bar, idx) => {
        if (idx < score) {
          bar.style.background = color;
        } else {
          bar.style.background = 'var(--border-color)';
        }
      });

      if (meterTextEl) {
        meterTextEl.textContent = label;
        meterTextEl.style.color = color;
      }
    });
  }

  // 6. Penanganan Form Login Submit + Verifikasi CAPTCHA
  const loginForm = document.getElementById('loginForm');
  const loginVerifyBtn = document.getElementById('captchaVerifyBtn');

  // Tombol verifikasi CAPTCHA independen
  if (loginVerifyBtn) {
    loginVerifyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      loginCaptcha.verify();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      Validator.clearAllErrors(loginForm);

      const emailInput = document.getElementById('loginEmail');
      const passwordInput = document.getElementById('loginPassword');
      const rememberInput = document.getElementById('rememberMe');
      const submitBtn = loginForm.querySelector('button[type="submit"]');

      let hasError = false;

      // Cek Email
      if (!Validator.isValidEmail(emailInput.value)) {
        Validator.showError(emailInput, 'Masukkan alamat email yang valid');
        hasError = true;
      }

      // Cek Password
      if (!passwordInput.value.trim()) {
        Validator.showError(passwordInput, 'Kata sandi wajib diisi');
        hasError = true;
      }

      if (hasError) return;

      // Cek apakah CAPTCHA sudah diverifikasi
      if (!loginCaptcha.checkStatus()) {
        // Coba verifikasi langsung dari input saat ini
        const verifiedNow = loginCaptcha.verify();
        if (!verifiedNow) {
          ToastManager.show('CAPTCHA Belum Lolos', 'Silakan verifikasi kode CAPTCHA terlebih dahulu sebelum masuk.', 'error');
          return;
        }
      }

      // Proses pengiriman ke server / Auth Service
      try {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="spinning" style="animation: spinIcon 0.6s linear infinite;">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10"></path>
          </svg>
          Memverifikasi Akun...
        `;

        const response = await AuthService.login({
          email: emailInput.value,
          password: passwordInput.value,
          remember: rememberInput.checked
        });

        ToastManager.show('Masuk Berhasil!', response.message, 'success');
        
        // Simulasi pengalihan halaman setelah sukses login
        setTimeout(() => {
          ToastManager.show('Info Template', 'Dalam proyek asli, Anda akan dialihkan ke halaman Dasbor / Beranda.', 'info', 5000);
        }, 1200);

      } catch (err) {
        ToastManager.show('Gagal Masuk', err.message, 'error');
        // Refresh CAPTCHA setiap kali login gagal demi keamanan
        loginCaptcha.refresh();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Masuk Sekarang';
      }
    });
  }

  // 7. Penanganan Form Registrasi Submit
  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      Validator.clearAllErrors(registerForm);

      const nameInput = document.getElementById('regName');
      const emailInput = document.getElementById('regEmail');
      const passwordInput = document.getElementById('regPassword');
      const confirmInput = document.getElementById('regConfirmPassword');
      const submitBtn = registerForm.querySelector('button[type="submit"]');

      let hasError = false;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
        Validator.showError(nameInput, 'Nama lengkap minimal 3 karakter');
        hasError = true;
      }

      if (!Validator.isValidEmail(emailInput.value)) {
        Validator.showError(emailInput, 'Masukkan alamat email yang valid');
        hasError = true;
      }

      const strength = Validator.checkPasswordStrength(passwordInput.value);
      if (strength.score < 2) {
        Validator.showError(passwordInput, 'Kata sandi terlalu lemah (minimal 8 karakter kombinasi huruf & angka)');
        hasError = true;
      }

      if (confirmInput.value !== passwordInput.value) {
        Validator.showError(confirmInput, 'Konfirmasi kata sandi tidak cocok!');
        hasError = true;
      }

      if (hasError) return;

      try {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Mendaftarkan Akun...';

        const response = await AuthService.register({
          name: nameInput.value,
          email: emailInput.value,
          password: passwordInput.value
        });

        ToastManager.show('Registrasi Sukses!', response.message, 'success');

        // Beralih otomatis ke tab login setelah registrasi sukses
        setTimeout(() => {
          document.querySelector('.auth-tab[data-tab="login"]').click();
          // Isi otomatis email di form login
          document.getElementById('loginEmail').value = emailInput.value;
        }, 1500);

      } catch (err) {
        ToastManager.show('Pendaftaran Gagal', err.message, 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Buat Akun Sekarang';
      }
    });
  }
});
