# Portofolio — Adila Shofia Ramadhana

Situs statis (HTML, CSS, JavaScript murni) bergaya *Luxury Cinematic Editorial*.
Tidak perlu proses build, dan bisa langsung tayang di Vercel atau GitHub Pages.

```
index.html        Halaman utama (7 bab)
styles.css        Gaya dan sistem motion
main.js           Animasi scroll, count-up, timeline, galeri, detail proyek, kursor
assets/img/       Foto dan gambar proyek
assets/favicon.svg
vercel.json       Pengaturan cache untuk Vercel
.nojekyll         Agar GitHub Pages menyajikan file apa adanya
```

## Cara 1 — Vercel (disarankan)

1. Buat akun gratis di https://vercel.com (bisa masuk dengan akun GitHub).
2. **Cara tercepat tanpa GitHub:** pasang Vercel CLI (`npm i -g vercel`), buka folder ini di terminal, lalu jalankan `vercel` dan ikuti pertanyaannya. Jalankan `vercel --prod` untuk versi final.
3. **Atau lewat GitHub:** unggah folder ini ke repository GitHub (lihat Cara 2, langkah 1–3), lalu di Vercel pilih **Add New → Project → Import** repository tersebut. Framework Preset: **Other**. Tidak ada build command, output directory biarkan kosong. Klik **Deploy**.
4. Situs tayang di alamat seperti `adila-portofolio.vercel.app`. Domain sendiri bisa ditambahkan di **Settings → Domains**.

## Cara 2 — GitHub Pages

1. Buat repository baru di https://github.com/new, misalnya `portofolio`.
2. Klik **uploading an existing file**, lalu seret **seluruh isi** folder ini (termasuk folder `assets`). Pastikan `index.html` berada di level paling atas, bukan di dalam subfolder.
3. Klik **Commit changes**.
4. Buka **Settings → Pages**. Pada *Source* pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
5. Setelah 1–2 menit situs tayang di `https://<username>.github.io/portofolio/`.

> Catatan: file `.nojekyll` diawali titik sehingga bisa tersembunyi di komputer. File ini tidak wajib untuk situs ini.

## Setelah tayang

- **Gambar pratinjau saat link dibagikan (WhatsApp/LinkedIn):** di `index.html`, ganti `content="assets/img/og.jpg"` menjadi alamat lengkap, misalnya `content="https://adila-portofolio.vercel.app/assets/img/og.jpg"`.
- **Mengganti foto:** timpa file di `assets/img/` dengan nama yang sama (misalnya `hero.jpg`). Foto asli beresolusi tinggi akan tampil jauh lebih tajam. Ukuran yang disarankan: lebar 1200–1600 px, format JPG.
- **Mengubah teks:** semua teks ada di `index.html`. Detail proyek (pop-up) ada di bagian `PROJECTS` di awal `main.js`.

## Aksesibilitas dan performa

- Menghormati pengaturan *prefers-reduced-motion*: semua konten langsung tampil tanpa animasi.
- Tanpa scroll-jacking dan tanpa preloader. Yang dianimasikan hanya transform, opacity, dan clip-path.
- Kursor kustom dan tombol magnetik hanya aktif di desktop. Di ponsel galeri digeser dengan jari.
- Navigasi keyboard: tautan lewati-ke-konten, fokus terlihat, panah kiri/kanan di galeri, Esc untuk menutup detail proyek.
