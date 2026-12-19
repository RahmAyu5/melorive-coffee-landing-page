# AGENTS.md — MÉLORIVE

## 1. Ringkasan Proyek

MÉLORIVE adalah landing page portofolio untuk brand coffee shop fiktif. Desain Stitch di `reference/stitch/code.html` menjadi acuan utama. Pertahankan karakter minimalis, elegan, hangat, premium, dan French-inspired tanpa membuat desain baru.

## 2. Teknologi Resmi

- React + Vite.
- JavaScript.
- CSS biasa; jangan menggunakan Tailwind CSS.
- GSAP dan ScrollTrigger untuk animasi yang memerlukan kontrol timeline atau berbasis scroll.

Jangan mengganti stack ini atau menambahkan dependency tanpa alasan yang jelas dan persetujuan pengguna.

## 3. Identitas dan Arahan Desain

- Font heading: Playfair.
- Font body: Poppins.
- Warna: putih dominan, krem, cokelat, dan cokelat gelap.
- Jangan menggunakan pink.
- Ikuti komposisi, tipografi, palet, dan visual pada desain Stitch yang sudah diberikan; jangan merancang ulang tanpa persetujuan.
- Hindari dekorasi berlebihan dan gradien tanpa tujuan.
- Gunakan CSS biasa untuk merepresentasikan styling desain Stitch.

## 4. Struktur Halaman dan Konten

Header berisi logo dan navigasi desktop/mobile; Header bukan section utama. Urutan halaman sesuai Stitch:

1. Hero
2. Menu
3. Promo
4. Tentang Kami
5. Testimoni Simulasi
6. Footer

Semua konten website menggunakan Bahasa Indonesia. Tampilkan label “Testimoni Simulasi” dengan jelas karena MÉLORIVE adalah brand fiktif. Gunakan tiga kutipan dan nama pelanggan yang sudah disetujui dari desain; jangan mengarang testimoni atau informasi bisnis lain.

## 5. Aturan Pengembangan

- Gunakan React function components dan struktur modular sederhana.
- Gunakan semantic HTML, class CSS deskriptif, dan layout responsif.
- Pastikan navigasi dan kontrol memiliki tujuan serta perilaku yang berfungsi.
- Perhatikan aksesibilitas, keyboard, performa, dan `prefers-reduced-motion`.
- Jangan menghapus atau memindahkan file/aset yang ada tanpa memeriksa dampaknya.
- Jelaskan perubahan penting sebelum perubahan besar.

## 6. Aset Gambar

- Simpan aset gambar aplikasi di `src/assets/images/`.
- Impor gambar dari modul JavaScript/JSX agar Vite menangani jalur aset saat build.
- Hindari URL gambar eksternal dan data URI Base64 besar dalam markup aplikasi.
- Pertahankan aset yang sudah ada sampai penggunaan serta dampak pemindahannya diperiksa.
- Gunakan gambar Stitch sebagai sumber visual; jangan mengganti dengan aset rekaan.

## 7. Animasi

- Gunakan GSAP untuk animasi yang memerlukan kontrol timeline; gunakan CSS untuk transisi sederhana.
- Gunakan ScrollTrigger untuk animasi scroll yang ada pada acuan desain dan bermanfaat bagi pengalaman.
- Bersihkan timeline, trigger, dan listener saat komponen dilepas.
- Hormati `prefers-reduced-motion`.

## 8. Pemeriksaan Hasil

- Periksa struktur proyek dan instruksi yang relevan sebelum bekerja.
- Setelah implementasi, jelaskan file yang berubah dan cara menjalankan proyek.
- Jalankan pemeriksaan yang diminta atau diperlukan untuk verifikasi, lalu laporkan hasilnya secara akurat.
