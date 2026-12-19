# PRD.md — MÉLORIVE

## 1. Ringkasan Produk

**Nama:** MÉLORIVE  
**Jenis:** Landing page coffee shop  
**Platform:** Website  
**Status:** Proyek portofolio

MÉLORIVE adalah konsep brand coffee shop fiktif dengan nuansa modern, minimalis, elegan, hangat, premium, dan French-inspired. Desain Stitch di `reference/stitch/code.html` menjadi acuan utama implementasi; proyek tidak membuat desain baru.

## 2. Tujuan

- Memperkenalkan brand MÉLORIVE.
- Menampilkan menu dan promosi sesuai desain Stitch.
- Menyampaikan suasana dan cerita brand melalui bagian Tentang Kami.
- Menyediakan pengalaman responsif dan mudah digunakan.
- Menunjukkan kemampuan UI/UX dan pengembangan frontend.

## 3. Target Pengunjung

- Mahasiswa dan pekerja muda.
- Penggemar kopi dan minuman.
- Orang yang mencari tempat untuk bersantai.
- Calon pelanggan yang ingin mengetahui menu dan karakter coffee shop.

## 4. Identitas Brand

Karakter brand: minimalis, elegan, hangat, modern, premium, French-inspired.

- Font heading: Playfair.
- Font body: Poppins.
- Warna: putih dominan, krem, cokelat, dan cokelat gelap.
- Pink tidak digunakan.
- Konten website menggunakan Bahasa Indonesia.

## 5. Struktur Halaman dan Konten

Header berisi logo serta navigasi desktop/mobile dan bukan section utama. Urutan halaman sesuai desain Stitch:

1. **Hero:** headline, deskripsi, CTA, dan visual utama sesuai acuan.
2. **Menu:** menu unggulan dan daftar minuman sesuai isi Stitch.
3. **Promo:** promosi minuman sesuai konten dan tata letak Stitch.
4. **Tentang Kami:** cerita/visual suasana brand sesuai Stitch.
5. **Testimoni Simulasi:** tiga kutipan dan nama pelanggan dari desain Stitch, diberi label simulasi yang terlihat jelas.
6. **Footer:** navigasi dan informasi yang memang tercantum pada acuan atau telah diberikan.

Jangan menambahkan section Location. Jangan mengarang harga, penawaran, alamat, jam buka, kontak, atau klaim bisnis yang belum ditentukan. Testimoni hanya boleh memakai tiga kutipan dan nama yang disetujui serta harus ditandai sebagai simulasi.

## 6. Kebutuhan Fungsional

- Navigasi desktop dan mobile mengarah ke tujuan yang tersedia pada halaman.
- Menu mobile dapat dibuka dan ditutup serta dapat digunakan dengan keyboard.
- CTA memiliki tujuan yang nyata dan mengikuti acuan Stitch.
- Interaksi dan animasi tidak menghalangi penggunaan.

## 7. Kebutuhan Non-Fungsional

### Responsif

Mendukung desktop, tablet, dan mobile tanpa konten terpotong atau overflow horizontal.

### Aksesibilitas

- Gunakan elemen HTML semantik dan kontrol yang dapat dioperasikan dengan keyboard.
- Sediakan kontras yang memadai, label kontrol, teks alternatif gambar, dan fokus yang terlihat.
- Hormati `prefers-reduced-motion`.

### Performa dan Pemeliharaan

- Gunakan aset gambar lokal dan optimalkan ukuran file.
- Hindari animasi yang membebani browser.
- Jaga komponen dan stylesheet mudah dipahami.

## 8. Teknologi

- React + Vite.
- JavaScript.
- CSS biasa tanpa Tailwind CSS.
- GSAP + ScrollTrigger.

## 9. Cakupan

### Termasuk

- Landing page satu halaman dengan Hero, Menu, Promo, Tentang Kami, Testimoni Simulasi, dan Footer.
- Header logo dan navigasi desktop/mobile.
- Tampilan responsif dan interaksi sesuai desain Stitch.
- Gambar disimpan lokal di `src/assets/images/`.

### Tidak termasuk

- Section Location.
- Pemesanan online, payment gateway, login, dashboard, database pelanggan, atau manajemen stok.
- Desain ulang dari acuan Stitch.

## 10. Kriteria Keberhasilan

- Struktur halaman memuat Hero, Menu, Promo, Tentang Kami, Testimoni Simulasi, dan Footer sesuai urutan.
- Header menyediakan logo dan navigasi tanpa dihitung sebagai section tambahan.
- Tampilan mengikuti acuan Stitch dan identitas MÉLORIVE.
- Font Playfair dan Poppins serta palet yang disepakati diterapkan konsisten.
- Gambar dimuat dari aset lokal.
- Layout responsif; navigasi dan kontrol berfungsi.
- Animasi tidak mengganggu dan menghormati reduced motion.
- Tidak ada error utama saat aplikasi dijalankan.
