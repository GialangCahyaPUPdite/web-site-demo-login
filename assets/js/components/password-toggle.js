/**
 * Modul Toggle Kata Sandi (Show / Hide Password)
 * Template Universal Login & Register Interaktif beserta CAPTCHA
 */

export class PasswordToggle {
  /**
   * Mengaktifkan toggle password pada seluruh tombol yang memiliki class `.toggle-password-btn`
   */
  static initAll() {
    const toggleBtns = document.querySelectorAll('.toggle-password-btn');
    
    toggleBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('data-target');
        const inputEl = document.getElementById(targetId);
        
        if (!inputEl) return;

        const isPassword = inputEl.type === 'password';
        inputEl.type = isPassword ? 'text' : 'password';

        // Ganti ikon mata terbuka vs tertutup
        if (isPassword) {
          btn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
              <line x1="1" y1="1" x2="23" y2="23"></line>
            </svg>
          `;
          btn.setAttribute('title', 'Sembunyikan kata sandi');
        } else {
          btn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          `;
          btn.setAttribute('title', 'Tampilkan kata sandi');
        }
      });
    });
  }
}
