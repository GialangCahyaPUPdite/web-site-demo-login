<p align="center">
  <img src="./assets/images/logo.svg" width="120" height="120" alt="AegisAuth Logo">
</p>

<h1 align="center">AegisAuth</h1>

<p align="center">
  <b>Template Web Autentikasi (Login & Registrasi) Enterprise beserta CAPTCHA Modular</b>
</p>

<p align="center">
  <a href="https://gialangcahyapupdite.github.io/web-site-demo-login/" target="_blank">
    <img src="https://img.shields.io/badge/🚀_Lihat_Live_Demo-Klik_di_Sini-00d2ff?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo">
  </a>
</p>

<br>

**AegisAuth** adalah template antarmuka autentikasi modern yang dirancang dengan arsitektur *Separation of Concerns* tanpa ketergantungan library berat. Dilengkapi dengan proteksi **CAPTCHA HTML5 Canvas**, validasi real-time, serta penyesuaian tema **Dark & Light Mode** untuk segala perangkat.

## Informasi

Template ini dibuat untuk memudahkan developer dalam menerapkan halaman login interaktif yang estetis, aman, dan berkelas enterprise. Kode terbagi secara modular sehingga sangat mudah dimodifikasi dan diintegrasikan ke dalam proyek berbasis PHP, Node.js, Laravel, maupun framework lainnya.

 **Uji Coba Langsung (Live Demo)**:  
Anda dapat mengecek dan mencoba interaktivitas form beserta CAPTCHA langsung melalui browser tanpa perlu instalasi via tautan berikut:  
 **[https://gialangcahyapupdite.github.io/web-site-demo-login/](https://gialangcahyapupdite.github.io/web-site-demo-login/)**

## Fitur !

- **3 Pilihan Tata Letak Siap Pakai**:
  - `index.html` (Versi 1) — *Split-Screen Kanan* (Form Login di Kanan, Branding di Kiri).
  - `index-v2.html` (Versi 2) — *Centered Layout* (Form Login tepat di Tengah Layar).
  - `index-v3.html` (Versi 3) — *Split-Screen Kiri* (Form Login di Kiri, Branding di Kanan).
- **Proteksi Anti-Bot Interaktif**: Menggunakan HTML5 Canvas CAPTCHA dengan garis distorsi acak (*noise lines & dots*) serta tombol perbarui (*refresh*).
- **Validasi Real-time & Password Meter**: Pengecekan format email langsung saat mengetik dan indikator visual kekuatan kata sandi (4 tingkat warna).
- **Dark & Light Mode Otomatis**: Transisi tema gelap dan terang instan yang tersimpan otomatis di `localStorage` browser.
- **Standar ES6 Modules**: JavaScript modular (`export`/`import`) yang rapi dan mudah dihubungkan ke REST API apa pun.

## Instalasi

Petunjuk cara mengunduh dan menjalankan **AegisAuth** secara lokal di komputer Anda:

```bash
git clone https://github.com/GialangCahyaPUPdite/web-site-demo-login.git
cd web-site-demo-login
npx serve .
```

*Catatan: Karena menggunakan ES6 Modules (`<script type="module">`), pastikan Anda menjalankan file melalui HTTP Server (seperti perintah `npx serve .` di atas atau menggunakan ekstensi **Live Server** di Visual Studio Code).*

## Memperbarui

Untuk menarik pembaruan kode terbaru dari repositori GitHub:

```bash
cd web-site-demo-login
git pull origin main
```

## Penyelesaian Masalah & Integrasi API

Jika Anda ingin menghubungkan form login dan registrasi ke REST API backend asli Anda (seperti endpoint `/api/login` atau `/api/register`), Anda hanya perlu mengubah satu file utama yaitu `assets/js/core/auth-service.js`:

```javascript
// Buka file: assets/js/core/auth-service.js
// Ganti simulasi Promise dengan koneksi fetch/axios ke endpoint server Anda:

export async function login(email, password) {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return await response.json();
}
```

Struktur form, validasi input, dan pop-up notifikasi (*Toast*) akan bekerja secara otomatis mengikuti hasil dari fungsi `login` dan `register` tersebut.

## Lisensi

Halaman web/template ini dapat digunakan secara **bebas** untuk proyek pribadi, edukasi, maupun komersial Anda. 

Besar harapan saya akan apresiasi dari Anda dengan bersedia mem-*follow* akun GitHub ini sebagai bentuk dukungan terhadap pengembangan template ini:

[![Follow GitHub](https://img.shields.io/badge/Follow%20GitHub-GialangCahyaPUPdite-181717?style=for-the-badge&logo=github)](https://github.com/login?return_to=https%3A%2F%2Fgithub.com%2FGialangCahyaPUPdite)

**Terima kasih!**
