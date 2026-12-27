# Progress

Log pengerjaan website portfolio. Entri terbaru di atas. Rencana lengkap ada di [PLAN.md](PLAN.md).

## Status langkah

| # | Langkah | Status |
|---|---|---|
| 0 | Init project, git, remote | Selesai |
| 1 | Desain Figma | Selesai, menunggu ACC |
| 2 | Bersihkan starter, pasang Motion | Belum |
| 3 | Foto WebP dan pengecekan ukuran | Belum |
| 4 | Tema, navbar, footer | Belum |
| 5 | Data konten | Belum |
| 6 | Home | Belum |
| 7 | Animasi kursor agent | Belum |
| 8 | Pop-up detail | Belum |
| 9 | Project | Belum |
| 10 | Gallery | Belum |
| 11 | About dan Contact | Belum |
| 12 | SEO dan performa | Belum |
| 13 | Cek akhir dan README | Belum |

## 2026-12-27

**Selesai**
- Project dibuat dengan Next.js 16.5, React 19, TypeScript, Tailwind 4. Lint dan build lolos.
- Plan ditulis dan di-ACC. Keputusan tercatat di PLAN.md bagian 10.
- Tiga commit pertama di-push ke `main`.
- File Figma dibuat: https://www.figma.com/design/5JVOQJRBhWcNNmUtRqkNdP
- `CLAUDE.md` dan catatan di vault Obsidian dibuat.
- Desain Figma selesai dan sudah dicek lewat screenshot: Foundations, lima halaman desktop (1440 px), pop-up project dan foto, delapan layar mobile (390 px), dan storyboard animasi pembuka.

**Keputusan**
- Desain Figma dibuat dan di-ACC dulu, baru coding.
- Huruf judul memakai Jersey 10. Pixelify Sans dicoba dulu, tetapi huruf B dan G sulit dibedakan ("Bandung" terbaca "Gandung").
- Gallery di mobile ditumpuk ke bawah selebar layar, supaya foto tidak terpotong jadi strip sempit.
- Link Cerberus memakai https://cerberusracingitb.com/ karena alamat Vercel lamanya 404.

**Temuan**
- Repo GitHub ini memakai format hash SHA-256, berbeda dari repo Agas yang lain (SHA-1). Repo lokal awalnya SHA-1 sehingga push ditolak, lalu dikonversi dengan `git fast-export` dan `git fast-import`. Hash commit berubah, isinya sama. Saat clone tidak perlu langkah khusus.
- Belum diuji apakah Vercel bisa mengimpor repo SHA-256. Cek ini sebelum langkah deploy.
- Vision bawaan macOS bisa memotong background Photo1 dengan bersih. Potongan Photo2 ikut membawa taplak meja, jadi Photo2 dipakai utuh.
- Gallery4 perlu target ukuran file (`cwebp -size`), karena kualitas 72 masih 964 KB.

**Menunggu dari Agas**
- ACC desain Figma.
- Tombol "View the code" hanya dipasang untuk project yang repo-nya publik. Cerberus tidak punya repo publik di akun Agas.
- Judul foto: "Good boy", "Red horns", "Kecak at dusk", dan "The council" masih usulan.
- Gambar teaser untuk empat project video. Sampai ada, sampulnya hanya tipografi.
