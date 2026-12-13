# Untuk Aksara

Satu halaman React untuk Aksara, dibuat oleh Maliqi. Gaya poster: kuning
matahari penuh, huruf hijau tua, garis tebal 2px, tanpa gradasi dan tanpa
sudut bulat. Isinya: penghitung hari sejak 14 Januari 2025, surat, enam
alasan, galeri foto, dan penutup.

## Jalankan di komputer

```bash
npm install
npm run dev
```

Buka http://localhost:5173

Build untuk hosting:

```bash
npm run build      # hasilnya di folder dist/
npm run preview    # cek hasil build secara lokal
```

## Yang paling sering diganti

Semua tulisan ada di satu file: `src/data/content.js`

| Bagian | Yang diubah |
| --- | --- |
| `profil` | nama, pengirim, tanggal jadian, judul tab browser |
| `hero` | kalimat pembuka di layar pertama |
| `penghitung` | judul dan catatan bagian hari |
| `surat` | isi surat, tanda tangan |
| `alasan` | daftar alasan, tambah atau kurangi item |
| `galeri` | judul dan tanggal tiap foto |
| `penutup` | kalimat terakhir |

Tanggal jadian memakai format `TAHUN-BULAN-TANGGAL`, contoh `2025-01-14`.
Penghitung hari membaca tanggal itu dan berjalan sendiri.

## Menaruh foto

Enam foto sudah terpasang di `public/foto/` sebagai `foto-1.jpg` sampai
`foto-6.jpg`, masing-masing sudah diperkecil ke sisi terpanjang 1400 px dan
diputar ke posisi tegak.

Mengganti foto:

1. Timpa file di `public/foto/` dengan nama yang sama, atau
2. Taruh file baru dengan nama lain lalu sesuaikan daftar di
   `src/data/content.js` bagian `galeri` (file, judul, tanggal).
3. Urutan tampil mengikuti urutan daftar itu, bukan nomor file.
4. Rasio bingkai 3:2, foto landscape paling pas. Foto tegak akan terpotong
   atas-bawah, jadi pilih yang subjeknya di tengah.

Kalau satu file hilang, kotak galeri tetap tampil rapi dengan ikon bunga dan
nama filenya, jadi halaman tidak terlihat rusak.

## Ganti warna

Semua warna ada di `src/index.css` bagian `:root`. Tiga warna utama:

- `--kuning` latar utama (#ffc61a)
- `--hijau` teks dan panel gelap (#14251a)
- `--krem` latar bagian yang butuh dibaca lama (#fff7e2)

Kalau `--kuning` diganti, ganti juga `--kuning-muda` dan `--kuning-tua` supaya
bayangan dan kelopak bunga tetap senada. Tidak ada mode gelap: halaman ini
sengaja satu tampilan, seperti poster.

## Struktur

```
src/
  data/content.js       semua teks
  components/           Nav, Hero, Pita, Penghitung, Surat, Alasan,
                        Galeri, Penutup
  components/Reveal.jsx animasi muncul saat digulir
  components/Icons.jsx  bunga matahari dan ikon lain, SVG
  styles/app.css        gaya per bagian
  index.css             token warna, reset, label
scripts/verify-site.mjs cek tampilan di 3 lebar layar dengan headless Chrome
```

## Cara memasang ke internet

Baca `PANDUAN-HOSTING.txt`.
