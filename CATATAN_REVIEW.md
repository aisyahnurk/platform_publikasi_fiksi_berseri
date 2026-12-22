# Catatan review: Platform Publikasi Fiksi Berseri

Review ini berdasarkan membaca seluruh kode frontend (React) dan backend (FastAPI).
Frontend sudah saya jalankan, build, lint, dan screenshot. Backend **belum dijalankan**, jadi
poin backend adalah temuan dari membaca kode.

## A. Yang sudah saya ubah di frontend

- Tampilan dirombak total: tema ungu tinta + hijau mint (terinspirasi bubble chat), bukan lagi krem/teal ala template Notion.
- Layout: sidebar diganti navbar atas (desktop) dan tab bawah (ponsel). Semua halaman responsif.
- Beranda: hero dengan ponsel animasi AU chat, daftar "Sedang ramai", filter genre + format, grid sampul.
- Pembaca: mode **Novel** (drop cap, ukuran huruf, mode gelap) dan mode **AU chat** (bubble kiri/kanan, tap "Lanjut" untuk membuka pesan satu per satu).
- Halaman **Tulis cerita** sekarang bisa membuat cerita AU chat (tokoh, warna bubble, isi chat), bukan hanya novel.
- Halaman baru **Library** (simpan cerita), tersimpan di localStorage.
- Cerita yang dibuat user tidak hilang saat refresh (localStorage).
- Login memakai **username** (sesuai backend `/auth/login`), bukan email.
- `api.js` diperbaiki: alamat dari `VITE_API_URL`, token JWT otomatis dikirim.
- Dibuang: data palsu (target baca 12/24, "148 bab dibaca", rating 4.9), menu yang tidak berfungsi (`#my-library`, dst.), CSS bawaan Vite yang tidak terpakai, `title` "frontend".
- Aksesibilitas dasar: fokus keyboard terlihat, label form, `aria-pressed`, dan `prefers-reduced-motion`.

## B. Yang masih kurang (prioritas tinggi)

1. **Frontend belum tersambung ke backend.** Semua halaman masih memakai `dataDummy.js`;
   login/daftar belum memanggil API. Ini pekerjaan terbesar yang tersisa.
2. **Bentuk data frontend dan backend belum cocok.** Perlu dipetakan:
   | Frontend | Backend |
   |---|---|
   | `coverColor` / `cover` (gradasi) | `cover_url` (gambar hasil `/upload/image`) |
   | `status: 'Berlanjut' / 'Tamat'` | `status: 'ongoing' / 'completed'` |
   | `reads`, `votes` di level cerita | tidak ada; hanya `votes_count` per bab |
   | `author` (username) | hanya `author_id` |
   | `chapter.content` | `narrative_content` |
   | `chapter.chat` | `chat_content` |
   | `chapter.date` | `created_at` |
   Saran: tambahkan `author_username`, `total_votes`, `chapters_count` ke `StoryResponse` di backend.
3. **Bab draft bocor.** `is_published` ada, tapi `GET /stories/{id}/chapters` dan `GET /chapters/{id}`
   mengembalikan semua bab ke siapa pun. Filter bab draft untuk non-penulis.
4. **`SECRET_KEY` JWT ditulis langsung di `auth.py`.** Pindahkan ke environment variable / `.env`
   sebelum repo di-push ke GitHub atau dipakai di server.
5. **`POST /upload/image` tidak butuh login dan tidak membatasi ukuran file.** Tambahkan
   `Depends(get_current_user)` dan batas ukuran (misal 2 MB).
6. **Tidak ada `requirements.txt` dan README kosong.** Tanpa ini teman kamu/dosen sulit menjalankan proyeknya.
   Dependensi yang dipakai: fastapi, uvicorn, sqlalchemy, pydantic[email] (email-validator),
   python-jose, passlib[bcrypt], python-multipart.
   Catatan: `passlib` sering bermasalah dengan `bcrypt` versi baru; jika error saat daftar, pin `bcrypt==4.0.1`.

## C. Yang masih kurang (prioritas menengah)

- **Nomor bab bisa dobel** dalam satu cerita (tidak ada unique constraint `story_id + chapter_number`).
- **Validasi lemah di backend:** password tanpa panjang minimum, username tanpa batas panjang/format,
  komentar boleh kosong atau sangat panjang.
- **Tidak ada pagination / pengurutan** di `GET /stories` (akan berat jika cerita banyak). Tambahkan `skip`, `limit`, `order_by`.
- **Tidak ada penghitung pembaca (views).** Frontend menampilkan "Dibaca"; backend perlu field/endpoint untuk itu.
- **File gambar tidak ikut terhapus** saat cerita dihapus. Fungsi `delete_upload_file_by_url` di `file/storage.py` sudah ada tapi tidak dipanggil.
- **Tokoh AU hanya bisa ditambah**, belum bisa diedit atau dihapus (`/stories/{id}/characters`).
- **`ChapterUpdate` tidak bisa mengubah** `chapter_number` dan `format_type`.
- Kode 403 dipakai saat cerita tidak ada di `add_character` / `create_chapter`; seharusnya 404.
- `vote_count` dan `comments_count` dihitung dengan `len(chapter.votes)` (memuat semua baris). Lebih efisien memakai `COUNT` query.
- Belum ada halaman/endpoint **profil penulis**, **"cerita saya"**, **edit/hapus bab** dari UI, dan **tambah bab baru** dari UI
  (backend sudah mendukung `POST /stories/{id}/chapters`).

## D. Saran urutan pengerjaan

1. Teman backend: poin B3, B4, B5, B6 + tambahan field di B2 (± 1–2 jam).
2. Kamu: ganti `dataDummy` dengan pemanggilan `api.js` (mulai dari login, lalu daftar cerita, lalu pembaca).
3. Tambahkan UI "Tambah bab" dan "Cerita saya".
4. Terakhir: pagination, views, dan profil.
