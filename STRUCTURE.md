# STRUCTURE.md — MÉLORIVE

## 1. Arsitektur

MÉLORIVE menggunakan React + Vite, JavaScript, CSS biasa, GSAP, dan ScrollTrigger. Struktur ini adalah target implementasi untuk landing page satu halaman yang mengikuti desain Stitch di `reference/stitch/code.html`.

Header menyediakan logo dan navigasi desktop/mobile, tetapi bukan section utama. Halaman menyusun Hero, Menu, Promo, Tentang Kami, Testimoni Simulasi, lalu Footer.

## 2. Struktur Folder Target

```text
melorive/
├── public/
├── src/
│   ├── assets/
│   │   └── images/                 # Gambar lokal yang diimpor oleh komponen
│   ├── components/
│   │   ├── Header.jsx              # Logo dan navigasi desktop/mobile
│   │   ├── Hero.jsx                # Section Hero
│   │   ├── Menu.jsx                # Section Menu
│   │   ├── Promo.jsx               # Section Promo
│   │   ├── TentangKami.jsx         # Section Tentang Kami
│   │   ├── Testimoni.jsx           # Section Testimoni Simulasi
│   │   └── Footer.jsx              # Section Footer
│   ├── styles/
│   │   ├── global.css              # Baseline, font, token warna, dan aturan global
│   │   └── page.css                # Layout dan gaya halaman/komponen
│   ├── App.jsx                     # Menyusun Header dan lima section
│   └── main.jsx                    # Mount React dan impor CSS global
├── reference/
│   └── stitch/
│       └── code.html               # Acuan desain; jangan ubah saat migrasi
├── index.html
├── package.json
├── vite.config.js                  # Tambahkan/ubah hanya sesuai kebutuhan Vite + React
├── AGENTS.md
├── PRD.md
├── DESIGN.md
└── STRUCTURE.md
```

Struktur di atas merupakan target, bukan klaim bahwa semua file telah tersedia. Periksa starter Vite dan aset saat ini sebelum membuat, mengganti, memindahkan, atau menghapus file. Jangan menghapus aset yang ada tanpa pemeriksaan dan persetujuan.

## 3. Komposisi Halaman

`App.jsx` menyusun:

1. `Header`
2. `Hero`
3. `Menu`
4. `Promo`
5. `TentangKami`
6. `Testimoni`
7. `Footer`

Komponen `Header` adalah navigasi, bukan section. Testimoni ditempatkan sebelum Footer tetapi tidak ditambahkan ke navigasi Header, sesuai desain Stitch.

## 4. Tanggung Jawab File

- **`main.jsx`:** entry point browser; memasang `<App />` dan mengimpor stylesheet global.
- **`App.jsx`:** komposisi Header serta section sesuai urutan.
- **`Header.jsx`:** logo, tautan navigasi desktop, kontrol menu mobile, dan state buka/tutup.
- **`Hero.jsx`, `Menu.jsx`, `Promo.jsx`, `TentangKami.jsx`, `Footer.jsx`:** markup dan konten section terkait berdasarkan Stitch.
- **`Testimoni.jsx`:** tiga kutipan/nama dari Stitch dengan label “Testimoni Simulasi” yang jelas.
- **`global.css`:** baseline, tipografi Playfair/Poppins, variabel putih/krem/cokelat/cokelat gelap, serta aturan global.
- **`page.css`:** layout, responsive rules, dan tampilan section/komponen dalam CSS biasa.
- **`src/assets/images/`:** gambar lokal yang digunakan halaman.
- **`index.html`:** metadata dokumen dan elemen root React; tidak memuat implementasi UI.

## 5. Penggunaan Aset Gambar

Simpan aset gambar aplikasi di `src/assets/images/`. Komponen mengimpor gambar sebagai modul, misalnya:

```jsx
import heroImage from '../assets/images/hero.webp';

<img src={heroImage} alt="Deskripsi gambar" />
```

Vite akan memproses impor tersebut dan menghasilkan URL aset yang sesuai saat build. Untuk gambar CSS, gunakan impor aset atau URL relatif stylesheet yang mengarah ke berkas di folder aset. Jangan menaruh Base64 besar di JSX atau mengandalkan URL eksternal untuk gambar halaman.

Sebelum memindahkan atau mengonversi gambar dari Stitch, periksa isi, ukuran, kualitas, rasio, dan penggunaan tiap gambar. Pertahankan aset lama sampai dependensi dan dampaknya dipastikan.

## 6. Animasi React

- Gunakan GSAP dan ScrollTrigger hanya untuk gerakan yang ada pada acuan dan memiliki tujuan.
- Kelola animasi sesuai lifecycle komponen React; bersihkan timeline, trigger, dan listener saat komponen dilepas.
- Gunakan CSS untuk transisi sederhana.
- Hormati `prefers-reduced-motion`.

## 7. Konvensi

- Gunakan function components, PascalCase untuk nama komponen, dan class CSS deskriptif.
- Gunakan CSS biasa; jangan menambahkan Tailwind.
- Ikuti desain Stitch; jangan menambah section, konten, atau elemen visual tanpa persetujuan.
- Gunakan HTML semantik, navigasi keyboard, dan layout responsif.
