
# Kontributor

| Nama | NRP |
| --- | --- |
| Moh. Rizky Rahmadian Makkani | 5025231035 |
| Muhammad Rizqi Ar Rasyid | 5025231062 |
| Tamam Fajar Briliansyah | 5025231142 |

# PlastiCraft

PlastiCraft adalah aplikasi web edukasi dan komunitas untuk mengurangi sampah plastik melalui kreasi ulang (upcycling). Pengguna dapat melihat karya, menyukai dan menyimpan inspirasi, serta membagikan hasil kreasi sendiri. Admin juga dapat membagikan tutorial langkah demi langkah.

## Latar Belakang Masalah

Permasalahan utama yang diangkat:

- Timbunan sampah plastik terus meningkat.
- Banyak masyarakat belum tahu cara praktis mengolah ulang plastik menjadi produk bernilai.
- Konten edukasi daur ulang sering tersebar dan tidak terpusat.

## Solusi yang Ditawarkan

PlastiCraft menyediakan satu platform untuk:

- Menampilkan galeri karya hasil upcycling dari komunitas.
- Menyediakan tutorial daur ulang yang terstruktur.
- Memberi interaksi sosial (like dan bookmark) agar ide terbaik mudah ditemukan.
- Memudahkan pengguna mengunggah karya dengan foto/video.

## Fitur Utama

- Autentikasi pengguna (register, login, logout) berbasis JWT cookie.
- Beranda dengan konten terbaru dan statistik edukasi.
- Halaman karya dengan filter kategori dan pengurutan.
- Halaman tutorial dari konten bertipe `TUTORIAL`.
- Unggah karya/tutorial (tutorial dibatasi untuk admin).
- Profil pengguna, edit profil, daftar karya pribadi, dan bookmark.
- API internal berbasis Next.js API Routes + Prisma ORM.

## Teknologi

- Next.js 15 (App Router + API Routes)
- React 19 + TypeScript
- Prisma ORM
- MySQL
- Tailwind CSS
- JWT + bcrypt

## Struktur Proyek

Repository ini memiliki kode aplikasi utama di folder `plasticraft/`.

```text
PlastiCraft/
	README.md
	plasticraft/
		app/				-> halaman dan komponen UI (App Router)
		pages/api/			-> endpoint backend (auth, karya, profil, upload)
		prisma/				-> skema database dan migration
		public/uploads/		-> penyimpanan file gambar/video upload
		lib/             	-> helper Prisma dan session
```

## Prasyarat

- Node.js 18+ (disarankan versi LTS terbaru)
- npm
- MySQL server aktif

## Konfigurasi Environment

Buat file `.env` di folder `plasticraft/` dengan minimal variabel berikut:

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/plasticraft"
JWT_SECRET="ganti_dengan_secret_yang_kuat"
```

Catatan:

- `DATABASE_URL` digunakan Prisma untuk koneksi database.
- `JWT_SECRET` wajib untuk proses login dan verifikasi sesi.

## Cara Menjalankan Aplikasi

1. Masuk ke folder aplikasi:

```bash
cd plasticraft
```

2. Install dependency:

```bash
npm install
```

3. Generate Prisma Client:

```bash
npx prisma generate
```

4. Jalankan migrasi database:

```bash
npx prisma migrate dev
```

5. Jalankan server development:

```bash
npm run dev
```

6. Buka aplikasi di browser:

```text
http://localhost:3000
```

## Script yang Tersedia

Di folder `plasticraft/`:

- `npm run dev` menjalankan aplikasi dalam mode development.
- `npm run build` membuat build production.
- `npm run start` menjalankan hasil build production.
- `npm run lint` menjalankan pemeriksaan lint.

## Peran Pengguna

- `USER`: dapat mengunggah karya (type `KARYA`), like, bookmark, dan kelola profil.
- `ADMIN`: semua kemampuan `USER` + dapat mengunggah konten tutorial (type `TUTORIAL`).

