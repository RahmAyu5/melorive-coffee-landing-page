# DESIGN.md — MÉLORIVE

## 1. Arah Visual

MÉLORIVE mengusung konsep **Minimalist French-Inspired Coffee House**. Desain Stitch di `reference/stitch/code.html` adalah acuan utama untuk komposisi, ukuran, susunan konten, visual, dan interaksi. Implementasi menerjemahkan desain tersebut ke React dan CSS biasa tanpa membuat desain baru.

Karakter visual:

- Minimalis dan bersih.
- Elegan tetapi tetap hangat dan mudah didekati.
- Editorial dengan visual storytelling yang kuat.
- Premium tanpa dekorasi berlebihan.

## 2. Palet Warna

Gunakan putih sebagai warna dominan, didukung krem, cokelat, dan cokelat gelap. Pink tidak digunakan.

| Warna | Hex | Penggunaan |
| --- | --- | --- |
| Putih | `#FFFFFF` | Latar utama |
| Krem hangat | `#F6F0E8` | Latar alternatif |
| Krem lembut | `#EDE3D5` | Latar atau bidang pendukung |
| Cokelat | `#603F2F` | Teks utama, navigasi, dan elemen aksi |
| Cokelat gelap | `#2E1508` | Heading dan kontras kuat |

Gunakan warna sesuai hierarki yang tampak pada Stitch. Hindari menambahkan warna lain atau gradien yang mengubah karakter acuan.

## 3. Tipografi

- **Heading:** Playfair, untuk judul dan aksen editorial.
- **Body:** Poppins, untuk paragraf, navigasi, tombol, dan informasi menu.
- Jaga hierarki ukuran dan line-height agar nyaman dibaca.
- Gunakan italic hanya jika sesuai dengan contoh di Stitch.

## 4. Tata Letak

- Ikuti komposisi dan jarak pada desain Stitch.
- Pertahankan whitespace dan alignment editorial.
- Hindari mengubah susunan section atau menambahkan dekorasi/komponen baru.
- Pastikan gambar memiliki proporsi dan crop yang sesuai dengan acuan.

## 5. Struktur Halaman dan Arahan Section

Header berisi logo serta navigasi desktop/mobile dan bukan section utama. Urutan lima section utama:

1. **Hero:** visual pembuka, headline, teks, dan CTA mengikuti Stitch.
2. **Menu:** produk unggulan serta daftar minuman mengikuti komposisi dan konten Stitch.
3. **Promo:** visual dan penawaran minuman mengikuti Stitch.
4. **Tentang Kami:** cerita dan visual suasana mengikuti Stitch.
5. **Testimoni Simulasi:** tiga kutipan pelanggan ditampilkan dalam kartu sederhana. Label simulasi terlihat jelas.
6. **Footer:** susunan tautan dan informasi mengikuti Stitch.

Jangan menambahkan section Location. Jangan menambahkan tautan Testimoni ke navigasi Header karena desain sumber tidak menyediakan tautan tersebut.

## 6. Gambar

Gunakan gambar dari desain Stitch dan simpan aset aplikasi secara lokal di `src/assets/images/`. Pertahankan makna, crop, rasio, dan teks alternatif yang relevan. Hindari URL gambar eksternal serta data URI besar dalam markup aplikasi. Jangan mengganti visual Stitch dengan gambar rekaan.

## 7. Interaksi dan Animasi

Pertahankan perilaku yang ditunjukkan Stitch, termasuk navigasi desktop/mobile, state menu mobile, indikator/progres scroll, dan reveal/parallax bila sesuai dengan tampilan acuan.

- Gunakan React untuk state dan lifecycle komponen.
- Gunakan GSAP + ScrollTrigger untuk animasi terkontrol dan berbasis scroll.
- Gunakan CSS untuk hover/transisi sederhana.
- Pastikan animasi halus, tidak mengganggu, dibersihkan saat komponen dilepas, dan menghormati `prefers-reduced-motion`.

## 8. Responsif

- **Desktop:** pertahankan komposisi horizontal dan editorial Stitch.
- **Tablet:** sesuaikan ukuran dan jarak tanpa mengubah hierarki visual.
- **Mobile:** ikuti susunan mobile Stitch, gunakan navigasi mobile, dan cegah overflow horizontal.

## 9. Testimoni Simulasi

- Letakkan setelah Tentang Kami dan sebelum Footer.
- Gunakan tiga kutipan, nama, dan keterangan pelanggan dari desain Stitch yang disetujui.
- Beri label “Testimoni Simulasi” yang terlihat jelas agar tidak disajikan sebagai klaim pelanggan nyata.
- Ikuti susunan kartu pada desain: tiga kolom desktop dan satu kolom mobile.

## 10. Pemeriksaan Desain

- [ ] Desain mengikuti Stitch tanpa perubahan konsep.
- [ ] Seluruh bagian hadir dalam urutan yang disepakati, termasuk Testimoni Simulasi sebelum Footer.
- [ ] Header tetap berupa navigasi, bukan section tambahan.
- [ ] Playfair dan Poppins digunakan sesuai perannya.
- [ ] Palet hanya memakai putih, krem, cokelat, dan cokelat gelap; tanpa pink.
- [ ] Gambar menggunakan aset lokal.
- [ ] Layout responsif dan animasi tidak berlebihan.
