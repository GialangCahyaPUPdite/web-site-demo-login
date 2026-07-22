/**
 * Modul Toast Notification Melayang (Pop-up)
 * Template Universal Login & Register Interaktif beserta CAPTCHA
 * 
 * Menampilkan pesan konfirmasi melayang di sudut kanan bawah dengan efek slide.
 */

export class ToastManager {
  static init() {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    this.container = container;
  }

  /**
   * Menampilkan toast notification baru
   * @param {string} title - Judul notifikasi
   * @param {string} message - Isi pesan
   * @param {string} type - 'success' | 'error' | 'info'
   * @param {number} duration - Waktu tunggu sebelum hilang (ms)
   */
  static show(title, message, type = 'info', duration = 4000) {
    if (!this.container) this.init();

    const toastEl = document.createElement('div');
    toastEl.className = `toast ${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === 'error') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    } else {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toastEl.innerHTML = `
      <div class="toast-icon">${iconSvg}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
    `;

    this.container.appendChild(toastEl);

    // Memicu animasi masuk dengan delay kecil agar transisi berjalan smooth
    requestAnimationFrame(() => {
      toastEl.classList.add('show');
    });

    // Otomatis hapus toast
    setTimeout(() => {
      toastEl.classList.remove('show');
      setTimeout(() => {
        if (toastEl.parentNode) {
          toastEl.parentNode.removeChild(toastEl);
        }
      }, 350);
    }, duration);
  }
}
