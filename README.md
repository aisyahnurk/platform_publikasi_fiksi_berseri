
# FiksiKita
### Platform Publikasi Fiksi Berseri

## Tentang Project

FiksiKita merupakan aplikasi berbasis web yang dikembangkan sebagai platform publikasi dan membaca karya fiksi berseri, termasuk novel dan Alternate Universe (AU).

Aplikasi ini memberikan fasilitas kepada penulis untuk membuat dan mempublikasikan cerita serta memberikan pengalaman membaca yang nyaman dan interaktif bagi pembaca.

FiksiKita juga menyediakan fitur interaksi seperti komentar, vote, dan penyimpanan cerita ke dalam library pribadi.

## Tujuan Project

1. Memudahkan penulis dalam mempublikasikan karya fiksi.
2. Menyediakan platform membaca novel dan AU secara digital.
3. Memudahkan pembaca menemukan cerita berdasarkan genre.
4. Membangun interaksi antara penulis dan pembaca.

## Teknologi yang Digunakan

### Frontend
- React.js
- Vite
- Axios
- React Router

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic

### Database
- SQLite

## Fitur Aplikasi

- Registrasi dan login pengguna.
- Katalog dan pencarian cerita.
- Kategori genre cerita.
- Detail cerita dan daftar bab.
- Membaca novel dalam mode narasi.
- Membaca AU dalam mode chat.
- Pembuatan dan publikasi cerita.
- Komentar dan vote.
- Library atau koleksi cerita.
- Dashboard administrator.

## Struktur Project

```text
platform_publikasi_fiksi_berseri/
│
├── backend/
│   ├── app/
│   ├── README.md
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
├── CATATAN_REVIEW.md
└── README.md
```

## Cara Menjalankan Project

### 1. Menjalankan Backend

Masuk ke folder backend:

```bash
cd backend
```

Aktifkan virtual environment dan instal dependensi sesuai petunjuk pada backend/README.md.

Jalankan server:

```bash
uvicorn app.main:app --reload
```

### 2. Menjalankan Frontend

Buka terminal baru:

```bash
cd frontend
```

Instal dependensi:

```bash
npm install
```

Jalankan aplikasi:

```bash
npm run dev
```

## Dokumentasi API

Dokumentasi API backend dapat diakses melalui Swagger UI setelah server FastAPI berhasil dijalankan:

http://localhost:8000/docs

## Anggota Kelompok

1. Aisyah
2. Amanda Nadhi

## Jenis Aplikasi

Web Application

## Repository

https://github.com/aisyahnurk/platform_publikasi_fiksi_berseri.git
