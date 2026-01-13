# ❄️ Tugas Day 1 - Avalanche dApp

**Nama:** Dimas Febrianto Wicaksono  
**NIM:** 251011401392

## 📝 Deskripsi Proyek
Ini adalah tugas submission untuk **Day 1: Blockchain Fundamentals & Avalanche Fundamentals**. Aplikasi ini adalah sebuah dApp (Decentralized Application) sederhana yang berfungsi untuk menghubungkan wallet crypto (Core Wallet / MetaMask) ke jaringan Avalanche Fuji Testnet.

## 🚀 Fitur yang Sudah Jalan
Sesuai dengan instruksi tugas, fitur-fitur yang sudah diimplementasikan di dApp ini adalah:

1.  **Connect Wallet**: Tombol buat ngehubungin wallet browser ke aplikasi.
2.  **Display Info**: Nampilin alamat wallet (disingkat biar rapi), dan saldo AVAX.
3.  **Network Validation**: Ngecek apakah user lagi di jaringan **Avalanche Fuji Testnet**. Kalo salah, bakal muncul peringatan merah.
4.  **Auto Update**: Kalo user ganti akun atau ganti network di walletnya, tampilan di web otomatis berubah tanpa perlu refresh.
5.  **Data Mahasiswa**: Menampilkan Nama dan NIM saya di UI.

## 🛠️ Cara Menjalankan Project

1.  Pastikan sudah install **Node.js**.
2.  Buka terminal di folder project ini.
3.  Jalankan perintah berikut buat nyalain server lokal:
    ```bash
    node server.js
    ```
4.  Buka browser dan akses alamat:
    [http://localhost:3000](http://localhost:3000)

## 📂 Struktur Folder
- `index.html`: Struktur tampilan web.
- `script.js`: Logika buat interaksi sama blockchain (connect wallet, cek chain ID, dll).
- `server.js`: Server lokal sederhana pake Node.js.
- `style.css`: File styling biar tampilannya lebih oke.
