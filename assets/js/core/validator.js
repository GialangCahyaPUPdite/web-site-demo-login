/**
 * Modul Validator Form Real-time
 * Template Universal Login & Register Interaktif beserta CAPTCHA
 * 
 * Modul ini menangani pengecekan email, kekuatan password, dan validasi field secara independen
 * sehingga mudah diadaptasi ke form lain di web proyek Anda.
 */

export const Validator = {
  /**
   * Memvalidasi format email standar menggunakan Regular Expression
   * @param {string} email 
   * @returns {boolean}
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(String(email).trim().toLowerCase());
  },

  /**
   * Mengecek kekuatan password dan mengembalikan skor serta label deskriptif
   * @param {string} password 
   * @returns {Object} { score: number (0-4), label: string, color: string }
   */
  checkPasswordStrength(password) {
    let score = 0;
    if (!password) {
      return { score: 0, label: 'Belum diisi', color: 'var(--text-muted)' };
    }

    // Kriteria evaluasi
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const results = [
      { label: 'Sangat Lemah', color: 'var(--danger)' },
      { label: 'Lemah', color: 'var(--danger)' },
      { label: 'Cukup', color: 'var(--warning)' },
      { label: 'Kuat', color: 'var(--secondary)' },
      { label: 'Sangat Kuat', color: 'var(--accent)' }
    ];

    return {
      score: score,
      ...results[score]
    };
  },

  /**
   * Menampilkan pesan error pada elemen input form
   * @param {HTMLElement} inputElement - Elemen input HTML
   * @param {string} message - Pesan error yang ditampilkan
   */
  showError(inputElement, message) {
    if (!inputElement) return;
    
    inputElement.classList.add('has-error');
    
    // Cari elemen error message di sekitar input
    const wrapper = inputElement.closest('.form-group');
    if (wrapper) {
      const errorMsgEl = wrapper.querySelector('.error-message span');
      if (errorMsgEl) {
        errorMsgEl.textContent = message;
      }
    }
  },

  /**
   * Menghapus status dan pesan error dari elemen input
   * @param {HTMLElement} inputElement - Elemen input HTML
   */
  clearError(inputElement) {
    if (!inputElement) return;
    
    inputElement.classList.remove('has-error');
    const wrapper = inputElement.closest('.form-group');
    if (wrapper) {
      const errorMsgEl = wrapper.querySelector('.error-message span');
      if (errorMsgEl) {
        errorMsgEl.textContent = '';
      }
    }
  },

  /**
   * Menghapus seluruh error dalam sebuah form
   * @param {HTMLFormElement} formElement 
   */
  clearAllErrors(formElement) {
    if (!formElement) return;
    const inputs = formElement.querySelectorAll('.form-input');
    inputs.forEach(input => this.clearError(input));
  }
};
