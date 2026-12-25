# Minkop & Space

Website satu halaman dengan HTML, CSS, dan JavaScript biasa. Buka `index.html` langsung, atau lewat Laragon di `http://localhost/minkop`.
Huruf dimuat dari Google Fonts, jadi perlu internet agar tampil sesuai desain.

## Sumber isi (dicek 25 Desember 2026)

| Isi | Sumber |
| --- | --- |
| Menu dan harga | PDF "PRODUK MINKOP" di direct.me/minkopnspace |
| Jam buka | Caption Instagram @minkopspace, 7 Desember 2026 |
| Titik peta | Tautan Maps di direct.me/minkopnspace |
| Alamat, kisaran harga, Kode Plus | Google Maps |

## Mengubah isi

| Isi | Tempat |
| --- | --- |
| Menu dan harga | `index.html`, bagian `MENU`: empat etiket di atas, daftar lengkap di bawahnya |
| Tanda senyum "Pilihan Minkop" | `index.html`, `<svg class="fav">` di sebelah nama menu |
| Jam buka | Dua tempat: `index.html` bagian `alamat`, dan `JAM` di `assets/js/main.js` |
| Logo | `index.html`, simbol `s-logo` (digambar ulang dari foto papan nama) |
| Gambar minuman | `assets/img/menu/` |

Cara mengganti gambar: simpan berkas baru di folder yang sama, lalu ubah `src`, `width`, `height`, dan `alt` di `index.html`.

## Warna

Diatur di awal `assets/css/style.css`. Warna latar yang merembes punya salinan di `WARNA` dalam `assets/js/latar.js`; ubah keduanya bersamaan.
Warna latar tiap bagian ditentukan atribut `data-latar` di `index.html`.

## Berkas skrip

- `assets/js/pintu.js`: animasi pintu pembuka
- `assets/js/latar.js`: warna latar yang merembes saat scroll
- `assets/js/main.js`: parallax, gelas racikan, sepeda, stiker, tab menu, jam buka, navigasi
