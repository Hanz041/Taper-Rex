# Panduan Proyek EduWork 🎓

EduWork adalah platform manajemen proyek berbasis tim yang dirancang untuk mempermudah kolaborasi dalam lingkungan pendidikan atau pelatihan. Proyek ini dibangun dengan arsitektur **Full-stack (Monorepo-style)** menggunakan teknologi modern.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini terdiri dari dua bagian utama: **Backend** dan **Frontend**. Pastikan Anda memiliki [Node.js](https://nodejs.org/) terinstall di sistem Anda.

### 1. Persiapan Backend
Buka terminal baru di direktori `backend`:
```bash
# Masuk ke folder backend (jika belum)
cd backend

# Install dependensi
npm install

# Setup Database (SQLite) & Sinkronisasi Prisma
npx prisma generate
npx prisma migrate dev --name init

# Menjalankan server backend
npm run start:dev
```
Server backend akan berjalan di: `http://localhost:3000`

### 2. Persiapan Frontend
Buka terminal baru di direktori `frontend`:
```bash
# Masuk ke folder frontend (jika belum)
cd frontend

# Install dependensi
npm install

# Menjalankan aplikasi frontend
npm run dev
```
Aplikasi frontend akan berjalan di: `http://localhost:5173`

---

## 🛠️ Arsitektur Teknologi

Aplikasi ini menggunakan stack teknologi profesional:

- **Backend**:
  - **Framework**: [NestJS](https://nestjs.com/) (Node.js framework modern).
  - **ORM**: [Prisma](https://www.prisma.io/) (Untuk interaksi database yang aman dan efisien).
  - **Database**: SQLite (Ringan dan tidak memerlukan instalasi server database tambahan).
  - **Validasi**: `class-validator` untuk memastikan data yang masuk sesuai standar.

- **Frontend**:
  - **Library**: [React](https://reactjs.org/) dengan **TypeScript**.
  - **Build Tool**: [Vite](https://vitejs.dev/) (Cepat dan efisien).
  - **Styling**: Vanilla CSS & Tailwind-like utilities untuk desain yang bersih dan modern.
  - **Routing**: [React Router](https://reactrouter.com/) untuk navigasi antar halaman.

---

## 📚 Struktur Folder Utama

```text
EDUWORK/
├── backend/
│   ├── prisma/             # Schema database dan migrasi
│   ├── src/
│   │   ├── teams/          # Modul manajemen tim (Controller, Service, DTO)
│   │   ├── prisma/         # Konfigurasi Prisma Service
│   │   └── main.ts         # Entry point API
├── frontend/
│   ├── src/
│   │   ├── components/     # Komponen UI yang dapat digunakan kembali
│   │   ├── pages/          # Halaman utama (ProjectList, ProjectDetail)
│   │   ├── App.tsx         # Konfigurasi utama & Routing
│   │   └── main.tsx        # Entry point React
```

---

## 🎤 Panduan Presentasi (Tips)

Jika Anda mempresentasikan proyek ini, berikut adalah alur yang disarankan:

1.  **Pembukaan**: Jelaskan masalah yang ingin diselesaikan (sulitnya memantau progres tugas tim dalam proyek edukasi).
2.  **Dashboard Utama**: Tunjukkan daftar proyek. Jelaskan fitur "Create New Project" yang memungkinkan user membuat ruang kolaborasi baru secara dinamis.
3.  **Detail Proyek**: Klik salah satu proyek. Tunjukkan dashboard detail yang berisi daftar tugas (Tasks).
4.  **Interaksi**: Cobalah membuat tugas baru atau mengubah status tugas. Jelaskan bahwa **Progress Bar** di bagian atas berubah secara otomatis (real-time calculation) berdasarkan tugas yang selesai.
5.  **Teknis**: Jelaskan sedikit tentang penggunaan **NestJS** dan **Prisma** sebagai backend yang handal, serta **React** untuk UI yang responsif.
6.  **Penutup**: Tekankan pada skalabilitas aplikasi ini untuk dikembangkan lebih lanjut (misalnya: fitur chat tim atau file sharing).

---

> [!TIP]
> **Data Persistence**: Karena menggunakan SQLite dan Prisma, semua proyek dan tugas yang Anda buat akan tersimpan permanen di file `backend/prisma/dev.db`. Jangan hapus file tersebut jika ingin data tetap ada.
