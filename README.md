# Portofolio Anang

Website portofolio statis berbasis Vite, Tailwind CSS v4, dan JavaScript ES modules.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Bangun versi produksi dengan `npm run build`, lalu cek hasilnya memakai `npm run preview`.

## Deploy ke GitHub Pages

1. Pastikan repository GitHub bernama `portofolio-anang` dan remote sudah tersambung.
2. Jalankan `npm install` untuk memasang dependensi, termasuk `gh-pages`.
3. Jalankan `npm run deploy`.
4. Di GitHub, pilih **Settings → Pages** dan gunakan branch `gh-pages` sebagai sumber jika belum otomatis terpilih.

Konfigurasi `base: './'` menjaga aset dapat dimuat dari GitHub Pages.

## Memperbarui konten dan aset

- Data profil: `src/data/profile.js`.
- Proyek: `src/data/projects.js`; letakkan screenshot bernama huruf kecil di `public/images/projects/<nama-proyek>/` lalu masukkan path dan alt-nya ke data.
- Lab, desain, dan pengalaman: file yang sesuai di `src/data/`.
- Karya tulis dan jurnal: `src/data/writing.js`, ditampilkan oleh `src/components/writing.js`.
- Perjalanan dan scorecard kualitas: `src/data/journey.js` dan `src/data/quality.js`.
- Susunan markup bersama: `src/render.js`; Vite menyisipkannya agar konten tetap tersedia tanpa JavaScript.
- Gambar desain dapat ditambahkan ke `public/images/design/`, kemudian isi `src` di `src/data/design.js`.
- Letakkan CV pada `public/cv.pdf`; tombol unduhan hanya perlu ditambahkan setelah berkasnya tersedia.
