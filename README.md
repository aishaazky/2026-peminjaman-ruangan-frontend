# Sistem Peminjaman Ruangan PENS - Frontend

## Description

Frontend ini adalah antarmuka pengguna (UI) berbasis web yang dirancang khusus untuk Admin Tata Usaha (TU) Politeknik Elektronika Negeri Surabaya. Aplikasi ini berfungsi untuk memproses pengajuan sewa ruangan, mengelola data master ruangan, serta melakukan pembaruan status persetujuan secara efisien dan terstruktur.

## Features

- **Dashboard Navigasi Tab**: Pemisahan antarmuka antara manajemen operasional sewa dan data master ruangan tanpa reload halaman.
- **Manajemen Peminjaman (CRUD)**: Admin dapat menambah, mengedit data peminjam, serta menghapus catatan yang salah.
- **Sistem ACC & Status**: Fitur khusus untuk mengubah status peminjaman (Approved, Rejected, Pending) dengan indikator blok warna.
- **Manajemen Ruangan**: Pengelolaan inventaris gedung dan ruangan yang terhubung langsung dengan pilihan dropdown pada form sewa.

## Tech Stack

- **Framework**: React.js (Vite)
- **Language**: TypeScript (Type-safe development)
- **HTTP Client**: Axios (Komunikasi data dengan API Backend)
- **Styling**: Inline CSS (Midnight Blue & Gold Theme)

## Installation

1. Buka terminal dan masuk ke direktori frontend: cd frontend
2. Instal seluruh dependencies yang dibutuhkan: npm install

## Usage

1. Pastikan Backend API sudah berjalan di `http://localhost:5065`.
2. Jalankan aplikasi frontend dengan perintah: npm run dev
3. Buka browser dan akses alamat: `http://localhost:5173`.

## Environment Variables

Aplikasi ini menggunakan konfigurasi default untuk menghubungkan ke API server:

- **API Base URL**: `http://localhost:5065/api`

## Credits / Author Info

- **Aisha Azkiya Putri** - Teknik Informatika, Politeknik Elektronika Negeri Surabaya
- **Politeknik Elektronika Negeri Surabaya**
