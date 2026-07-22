/**
 * Modul CAPTCHA Interaktif Berbasis HTML5 Canvas
 * Template Universal Login & Register Interaktif beserta CAPTCHA
 * 
 * Modul ini merender teks CAPTCHA yang dinamis dengan rotasi acak, garis distorsi/noise anti-bot,
 * serta menangani validasi interaktif dengan umpan balik visual instant (shake error / centang hijau).
 */

export class CaptchaEngine {
  constructor(canvasId, inputId, refreshBtnId, statusId, boxId) {
    this.canvas = document.getElementById(canvasId);
    this.input = document.getElementById(inputId);
    this.refreshBtn = document.getElementById(refreshBtnId);
    this.statusEl = document.getElementById(statusId);
    this.boxEl = document.getElementById(boxId);
    
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.currentCode = '';
    this.isVerified = false;

    this.init();
  }

  /**
   * Inisialisasi event listener dan pembuatan awal CAPTCHA
   */
  init() {
    if (!this.canvas || !this.ctx) {
      console.warn('Elemen Canvas CAPTCHA tidak ditemukan di DOM!');
      return;
    }

    // Atur resolusi retina canvas agar tajam di layar HP maupun Desktop High-DPI
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = (rect.width || 180) * dpr;
    this.canvas.height = (rect.height || 52) * dpr;
    this.ctx.scale(dpr, dpr);

    // Generate pertama kali
    this.refresh();

    // Event listener tombol refresh
    if (this.refreshBtn) {
      this.refreshBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.animateRefresh();
        this.refresh();
      });
    }

    // Auto-clear status saat mengetik ulang
    if (this.input) {
      this.input.addEventListener('input', () => {
        if (this.statusEl && !this.isVerified) {
          this.statusEl.textContent = '';
          this.statusEl.className = 'captcha-status';
        }
      });
    }
  }

  /**
   * Menghasilkan string kode acak yang mudah dibaca (menghindari karakter membingungkan seperti O, 0, I, l)
   */
  generateCode(length = 6) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < length; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  /**
   * Merender kode ke atas Canvas beserta garis distorsi dan titik noise
   */
  render() {
    if (!this.ctx) return;

    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);

    // Bersihkan canvas dan beri warna latar belakang
    this.ctx.clearRect(0, 0, width, height);
    this.ctx.fillStyle = '#f8fafc';
    this.ctx.fillRect(0, 0, width, height);

    // 1. Gambar garis distorsi gelombang (Noise Lines)
    for (let i = 0; i < 4; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(Math.random() * width * 0.2, Math.random() * height);
      this.ctx.bezierCurveTo(
        Math.random() * width * 0.5, Math.random() * height,
        Math.random() * width * 0.8, Math.random() * height,
        width - Math.random() * width * 0.1, Math.random() * height
      );
      this.ctx.strokeStyle = `rgba(${Math.floor(Math.random() * 100 + 50)}, ${Math.floor(Math.random() * 100 + 50)}, ${Math.floor(Math.random() * 200 + 55)}, 0.45)`;
      this.ctx.lineWidth = Math.random() * 2 + 1;
      this.ctx.stroke();
    }

    // 2. Gambar titik-titik noise pengganggu bot (Noise Dots)
    for (let i = 0; i < 35; i++) {
      this.ctx.beginPath();
      this.ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 1.5 + 0.5, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(15, 23, 42, ${Math.random() * 0.3 + 0.1})`;
      this.ctx.fill();
    }

    // 3. Gambar masing-masing karakter dengan rotasi acak
    const fontSizes = [22, 24, 26];
    const charSpace = (width - 30) / this.currentCode.length;

    for (let i = 0; i < this.currentCode.length; i++) {
      this.ctx.save();
      const char = this.currentCode[i];
      const fontSize = fontSizes[Math.floor(Math.random() * fontSizes.length)];
      
      this.ctx.font = `800 ${fontSize}px 'Outfit', sans-serif`;
      
      // Posisi X dan Y dinamis
      const x = 18 + i * charSpace + (Math.random() * 4 - 2);
      const y = height / 2 + fontSize / 3 + (Math.random() * 6 - 3);

      this.ctx.translate(x, y);
      
      // Rotasi antara -18 sampai +18 derajat
      const angle = (Math.random() * 36 - 18) * Math.PI / 180;
      this.ctx.rotate(angle);

      // Warna font kontras dan elegan
      const colors = ['#3b82f6', '#4f46e5', '#1e293b', '#0f172a', '#0d9488'];
      this.ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      this.ctx.fillText(char, 0, 0);

      this.ctx.restore();
    }
  }

  /**
   * Membuat ulang CAPTCHA baru dan me-reset status verifikasi
   */
  refresh() {
    this.currentCode = this.generateCode(6);
    this.isVerified = false;
    
    if (this.input) {
      this.input.value = '';
      this.input.disabled = false;
    }
    
    if (this.boxEl) {
      this.boxEl.classList.remove('verified', 'error-shake');
    }
    
    if (this.statusEl) {
      this.statusEl.textContent = '';
      this.statusEl.className = 'captcha-status';
    }

    this.render();
  }

  /**
   * Efek animasi putar pada tombol refresh saat ditekan
   */
  animateRefresh() {
    if (!this.refreshBtn) return;
    this.refreshBtn.classList.add('spinning');
    setTimeout(() => {
      this.refreshBtn.classList.remove('spinning');
    }, 500);
  }

  /**
   * Memvalidasi input pengguna dengan kode CAPTCHA di Canvas
   * @returns {boolean} Apakah verifikasi berhasil
   */
  verify() {
    if (!this.input) return false;

    const userInput = this.input.value.trim().toUpperCase();

    if (!userInput) {
      this.showStatus('Silakan masukkan kode CAPTCHA di atas', 'error');
      this.triggerShake();
      return false;
    }

    if (userInput === this.currentCode) {
      this.isVerified = true;
      this.input.disabled = true;
      if (this.boxEl) {
        this.boxEl.classList.remove('error-shake');
        this.boxEl.classList.add('verified');
      }
      this.showStatus('Terverifikasi ✓', 'success');
      return true;
    } else {
      this.isVerified = false;
      this.showStatus('Kode CAPTCHA tidak cocok, coba lagi!', 'error');
      this.triggerShake();
      return false;
    }
  }

  /**
   * Menampilkan pesan status di bawah input CAPTCHA
   */
  showStatus(msg, type = 'info') {
    if (!this.statusEl) return;
    this.statusEl.textContent = msg;
    this.statusEl.className = `captcha-status ${type}`;
  }

  /**
   * Memicu animasi getar (shake) saat CAPTCHA salah
   */
  triggerShake() {
    if (!this.boxEl) return;
    this.boxEl.classList.remove('error-shake');
    // Force DOM reflow agar animasi bisa diputar berulang kali
    void this.boxEl.offsetWidth;
    this.boxEl.classList.add('error-shake');
  }

  /**
   * Mengembalikan status apakah pengguna sudah lolos verifikasi CAPTCHA
   */
  checkStatus() {
    return this.isVerified;
  }
}
