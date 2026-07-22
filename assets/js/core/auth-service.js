/**
 * Modul Layanan Autentikasi (Auth Service)
 * Template Universal Login & Register Interaktif beserta CAPTCHA
 * 
 * PENTING UNTUK DEVELOPER:
 * Modul ini dirancang dengan struktur Async/Promise sehingga Anda dapat dengan mudah
 * mengganti simulasi (mock) di bawah ini dengan pemanggilan API asli (`fetch` / `axios`)
 * ke backend server Anda (PHP, Node.js, Laravel, Django, dll.).
 */

export const AuthService = {
  /**
   * Melakukan proses Login (Masuk)
   * @param {Object} credentials - { email, password, remember }
   * @returns {Promise<Object>} Respons data dari server
   */
  async login({ email, password, remember }) {
    // --- CONTOH INTEGRASI API ASLI ---
    // try {
    //   const response = await fetch('/api/login', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email, password, remember })
    //   });
    //   if (!response.ok) throw new Error('Email atau kata sandi salah!');
    //   return await response.json();
    // } catch (err) {
    //   throw err;
    // }

    // --- SIMULASI MOCK UNTUK DEMO TEMPLATE ---
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email.includes('error@')) {
          reject(new Error('Akun tidak ditemukan atau kata sandi salah. Silakan coba lagi.'));
        } else {
          resolve({
            success: true,
            token: 'mock-jwt-token-sample-987654321',
            user: {
              email: email,
              name: email.split('@')[0],
              role: 'user'
            },
            message: 'Berhasil masuk ke sistem!'
          });
        }
      }, 1000);
    });
  },

  /**
   * Melakukan proses Registrasi (Daftar Baru)
   * @param {Object} userData - { name, email, password }
   * @returns {Promise<Object>} Respons data dari server
   */
  async register({ name, email, password }) {
    // --- CONTOH INTEGRASI API ASLI ---
    // const response = await fetch('/api/register', { ... });
    // return await response.json();

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email.includes('exists@')) {
          reject(new Error('Alamat email sudah terdaftar sebelumnya!'));
        } else {
          resolve({
            success: true,
            user: { name, email },
            message: 'Akun berhasil dibuat! Silakan masuk dengan akun baru Anda.'
          });
        }
      }, 1200);
    });
  },

  /**
   * Mengirimkan tautan pemulihan kata sandi (Reset Password)
   * @param {string} email 
   * @returns {Promise<Object>}
   */
  async forgotPassword(email) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email) {
          reject(new Error('Silakan masukkan alamat email Anda terlebih dahulu.'));
        } else {
          resolve({
            success: true,
            message: `Tautan pemulihan kata sandi telah dikirim ke ${email}.`
          });
        }
      }, 900);
    });
  }
};
