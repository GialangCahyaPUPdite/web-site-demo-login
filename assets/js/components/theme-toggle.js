/**
 * Modul Pengatur Tema (Dark / Light Mode Toggle)
 * Template Universal Login & Register Interaktif beserta CAPTCHA
 * 
 * Modul ini menyimpan preferensi tema pengguna di `localStorage` dan merubah
 * atribut `data-theme` pada tag `<html>`.
 */

export class ThemeToggle {
  constructor(toggleBtnId) {
    this.btn = document.getElementById(toggleBtnId);
    this.htmlEl = document.documentElement;
    
    // Cek tema yang tersimpan atau preferensi sistem OS
    this.currentTheme = localStorage.getItem('app-theme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    this.init();
  }

  init() {
    // Terapkan tema awal saat load
    this.applyTheme(this.currentTheme);

    // Event click tombol toggle
    if (this.btn) {
      this.btn.addEventListener('click', () => {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.currentTheme);
      });
    }
  }

  applyTheme(theme) {
    this.htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
    
    // Perbarui ikon matahari / bulan
    if (this.btn) {
      if (theme === 'dark') {
        this.btn.innerHTML = `
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        `;
        this.btn.setAttribute('title', 'Beralih ke Mode Terang (Light Mode)');
      } else {
        this.btn.innerHTML = `
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        `;
        this.btn.setAttribute('title', 'Beralih ke Mode Gelap (Dark Mode)');
      }
    }
  }
}
