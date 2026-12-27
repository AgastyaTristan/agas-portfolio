# Progress

Log pengerjaan website portfolio. Entri terbaru di atas. Rencana lengkap ada di [PLAN.md](PLAN.md).

## Status langkah

| # | Langkah | Status |
|---|---|---|
| 0 | Init project, git, remote | Selesai |
| 1 | Desain Figma | Selesai, di-ACC 27 Desember 2026 |
| 2 | Bersihkan starter, pasang Motion | Selesai |
| 3 | Foto WebP dan pengecekan ukuran | Selesai |
| 4 | Tema, navbar, footer | Selesai |
| 5 | Data konten | Selesai |
| 6 | Home | Selesai |
| 7 | Animasi kursor agent | Selesai |
| 8 | Pop-up detail | Selesai |
| 9 | Project | Selesai |
| 10 | Gallery | Selesai |
| 11 | About dan Contact | Selesai |
| 12 | SEO dan performa | Selesai |
| 13 | Cek akhir dan README | Selesai |

## 2026-12-27

**Selesai**
- Project dibuat dengan Next.js 16.5, React 19, TypeScript, Tailwind 4. Lint dan build lolos.
- Plan ditulis dan di-ACC. Keputusan tercatat di PLAN.md bagian 10.
- Tiga commit pertama di-push ke `main`.
- File Figma dibuat: https://www.figma.com/design/5JVOQJRBhWcNNmUtRqkNdP
- `CLAUDE.md` dan catatan di vault Obsidian dibuat.
- Desain Figma versi pertama selesai: lima halaman desktop, delapan layar mobile, pop-up, dan storyboard.
- Revisi 1 dari Agas selesai dan dicek lewat screenshot:
  - Lima halaman digabung jadi satu halaman dengan lima section, desktop dan mobile.
  - "Agastya Tristan" dan logo "AT" dibuat ulang dari satu huruf script.
  - Gallery tertutup secara bawaan. Foto muncul saat hover, atau ketukan di mobile.
- Revisi 2 dari Agas selesai dan dicek lewat screenshot, desktop dan mobile:
  - Hero tanpa foto diri dan tanpa label Projects, Gallery, About me, Say hi. Nama jadi satu baris di atas foto kombi.
  - Tujuh warna dibuat lebih kalem di seluruh file. Teks di atas warna aksen selalu gelap.
  - Contact dirancang ulang sebagai kartu pos tanpa foto diri, kontak ditulis 42 px (mobile 26 px) dengan tombol Copy.
  - Storyboard animasi pembuka disesuaikan: layout, type, color, photo.
- Revisi 3 dari Agas selesai: tulisan hero diperbesar. Nama jadi dua baris dan menu navbar 16 ke 20 px. Kalimat pembuka dan tombol sempat dibesarkan, lalu dikembalikan ke 48 px dan 16 px atas permintaan Agas. Mobile dan storyboard ikut disesuaikan.
- Desain Figma di-ACC Agas.
- Langkah 2: file contoh Next.js dihapus, Motion 15 dipasang (`motion/react`). Lint dan build lolos, halaman lokal terbuka tanpa error console.
- Langkah 3: 13 gambar WebP dibuat (terbesar 454 KB, tanpa EXIF), background foto Agas dihapus dan tepinya bersih di latar gelap, `npm run check:images` menolak file non-WebP dan file di atas 500 KB.
- Langkah 4: tema tujuh warna, Jersey 10 dan Familjen Grotesk lewat `next/font`, navbar menempel dengan blok biru yang mengikuti section, menu mobile memakai `<dialog>`, footer, dan lima section kosong. Navigasi dicek di 1440 dan 375 px.
- Langkah 5: data profil, 11 project, 4 foto, 16 skill, dan riwayat di `src/data`, ikon Devicon di `public/icons`, dan `docs/CREDITS.md`. Data kamera dari EXIF asli. Semua link project membalas 200.
- Langkah 6: hero foto kombi dengan nama pixel, kalimat pembuka, dua tombol, dua kursor, dan teks berjalan. Posisi di 1440 px sama dengan Figma, dicek juga di 390, 768, dan 1920 px. Teks berjalan diam kalau `prefers-reduced-motion` aktif.
- Langkah 7: empat kursor berlabel merangkai Home dalam 4 detik, sekali per sesi. Klik, scroll, tombol keyboard, dan Skip intro sudah dicek bisa mengakhirinya. Setiap judul section punya satu kursor kecil. `prefers-reduced-motion` dicek dengan memalsukan jawabannya di skrip, belum dengan pengaturan sistem sungguhan.
- Perbaikan setelah langkah 7: kursor type ketiga yang tertinggal setelah intro disembunyikan, intro tetap tampil di tautan `?utm_…`, dan halaman tidak lagi bisa digeser ke samping di lebar 320 dan 768 px.
- Langkah 8: pop-up detail untuk project dan foto. Esc, klik di luar, tombol Back, panah kiri dan kanan, fokus kembali ke item asal, dan alamat ?open=<slug> sudah dicek
- Langkah 9: rak project berisi 11 kaset dengan filter, seret, tombol panah, dan keyboard. Tujuh link web dan GitHub menjawab 200; empat link Instagram belum bisa dipastikan dari skrip
- Langkah 10: gallery empat map. Foto muncul saat hover, fokus keyboard, atau ketukan pertama; ketukan kedua membuka pop-up. Foto baru cukup ditambah di src/data/photos.ts
- Langkah 11: About (foto, judul terseleksi, dock 16 skill, folder riwayat) dan Contact (kartu pos, tombol salin) selesai.
- Langkah 12: metadata, gambar pratinjau link, favicon, dan data Person untuk mesin pencari. Lighthouse HP (3 kali): performa 96 sampai 97, aksesibilitas 100, best practices 100, SEO 100. Gambar pratinjau dan favicon belum ada di Figma, menunggu persetujuan.
- Langkah 13: cek akhir di 320, 375, 768, 1024, dan 1440 px: tidak ada geser samping, gambar rusak, atau error konsol. Lighthouse desktop 100 di semua nilai. Mode reduced motion dicek lewat pengaturan Chrome, yang tersisa hanya perubahan transparansi. Map gallery yang menembus navbar diperbaiki. README dilengkapi.
- 40 commit dibagi ke 12 branch dan 12 PR, lalu di-merge berurutan ke `main`. Lint dan build lolos di setiap branch. Isi `main` setelah merge sama dengan versi lokal yang sudah dicek.
- Revisi dari Agas setelah merge:
  - Tiap section pas satu layar laptop: ukuran halaman ikut tinggi layar (`html` di `globals.css`, 13 sampai 16 px). Dicek di 1280x680, 1470x797, 1470x830, 1440x900, dan 1728x990. Section About terdiri dari dua layar: profil dan riwayat. HP dan tablet tegak tetap mengikuti panjang isi.
  - Rak project bergulir ke samping, kaset naik satu per satu saat pertama terlihat, dan kaset terbuka saat hover. Di HP ketukan pertama membuka kaset, ketukan kedua membuka detail. Seret dengan mouse diganti geser trackpad serta tombol panah.
  - Rak project berputar tanpa ujung di kedua arah. Kaset yang lewat dipindahkan ke sisi lain di luar layar, posisi scroll tidak diubah supaya momentum tidak putus. Hasil filter yang muat di satu layar tetap diam di tengah. Dicek di 375, 1470, dan 1920 px.
  - Animasi pembuka diganti menjadi swarm rebuild: 24 kursor (12 di HP) merangkai keenam layar website di satu kanvas, lalu kamera masuk ke Home, total 4,5 detik. Dicek di 320, 375, 768, 1024, dan 1470 px, termasuk melewati di awal, tengah, dan akhir lewat klik, scroll, keyboard, tombol Skip, dan ubah ukuran jendela. Gerakan stabil 60 fps, juga dengan CPU diperlambat 4 kali. Lighthouse HP 97 dan 98 untuk performa, 100 untuk nilai lain. Atas permintaan Agas animasi diputar di setiap muat ulang, bukan sekali per sesi.
  - Lalu disederhanakan atas permintaan Agas: hanya Home yang dirangkai, 13 kursor (9 di HP), sekitar 2 detik. Kanvas berisi semua layar dihapus.
  - Lalu digambar ulang mengikuti video contoh "Swarm Rebuild" dari Agas, karena versi potongan yang dibawa terbang terasa kurang halus. Sekarang 3,2 detik, 60 fps juga di CPU yang diperlambat 4 kali, Lighthouse mobile 97.
  - Bug dari Agas diperbaiki (28 Desember 2026): scroll membuat animasi langsung hilang. Sekarang scroll ditahan sampai animasi selesai.

**Keputusan**
- Desain Figma dibuat dan di-ACC dulu, baru coding.
- Huruf judul memakai Jersey 10. Pixelify Sans dicoba dulu, tetapi huruf B dan G sulit dibedakan ("Bandung" terbaca "Gandung").
- Cuplikan project, foto, dan kontak di Home dihapus karena section aslinya ada di halaman yang sama.
- Photo2 dan cerita fotografi masuk ke folder Photography di About. Di mobile tetap tampil langsung.
- Gallery di mobile memakai map yang ditumpuk ke bawah. Ketukan pertama membuka map, ketukan pada foto membuka pop-up.
- Pita teks berjalan memakai warna panel gelap dengan titik kuning. Versi merah menyatu dengan panel About, versi kuning terlalu ramai.
- Foto diri di About dan foto di folder Photography tetap dipakai, karena permintaan revisi hanya untuk hero dan Contact.
- Favicon (kursor kuning) dan gambar pratinjau link (nama pixel di latar gelap) dipakai tanpa desain Figma. Agas menyetujuinya saat meminta merge semua PR.
- Favicon diganti menjadi tulisan AT seperti di header atas permintaan Agas (28 Desember 2026). Ikon tab sedikit lebih tebal supaya terbaca di ukuran kecil.
- Link Cerberus memakai https://cerberusracingitb.com/ karena alamat Vercel lamanya 404.
- Ukuran section, perilaku rak, dan animasi pembuka di website sekarang berbeda dari Figma, atas permintaan langsung Agas. Figma belum disesuaikan.

**Temuan**
- Repo GitHub ini memakai format hash SHA-256, berbeda dari repo Agas yang lain (SHA-1). Repo lokal awalnya SHA-1 sehingga push ditolak, lalu dikonversi dengan `git fast-export` dan `git fast-import`. Hash commit berubah, isinya sama. Saat clone tidak perlu langkah khusus.
- Belum diuji apakah Vercel bisa mengimpor repo SHA-256. Cek ini sebelum langkah deploy.
- Vision bawaan macOS bisa memotong background Photo1 dengan bersih. Potongan Photo2 ikut membawa taplak meja, jadi Photo2 dipakai utuh.
- Di Figma, mengganti nilai variabel warna bisa menghapus transparansi cat yang terhubung ke variabel itu. Transparansi sekarang disimpan di layer.
- Gallery4 perlu target ukuran file (`cwebp -size`), karena kualitas 72 masih 964 KB.

**Menunggu dari Agas**
- Tombol "View the code" hanya dipasang untuk project yang repo-nya publik. Cerberus tidak punya repo publik di akun Agas.
- Buka sekali empat link Instagram di project video. Skrip tidak bisa memastikan isinya.
- Judul foto: "Good boy", "Red horns", "Kecak at dusk", dan "The council" masih usulan.
- Gambar teaser untuk empat project video. Sampai ada, sampulnya hanya tipografi.
