# agas-portfolio

Website portfolio pribadi Agastya Tristan. Next.js 16.5 (App Router), React 19, TypeScript strict, Tailwind CSS 4.

@AGENTS.md

## Baca dulu

1. `docs/PROGRESS.md`: posisi pekerjaan sekarang.
2. `docs/PLAN.md`: rencana, desain, daftar project, dan keputusan yang sudah di-ACC.
3. Figma: https://www.figma.com/design/5JVOQJRBhWcNNmUtRqkNdP

## Gerbang ACC

Desain Figma sudah di-ACC user. Tampilan yang belum ada di Figma perlu desain dan ACC dulu. Status ACC tercatat di `docs/PROGRESS.md`.

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server lokal di port 3000 |
| `npm run lint` | ESLint |
| `npm run build` | Build produksi, sekaligus cek tipe |
| `npm run check:images` | Gagal kalau ada foto selain WebP atau di atas 500 KB |

Jalankan `lint` dan `build` sebelum commit yang menyentuh kode.

## Aturan project

- Teks di website bahasa Inggris penuh. Dokumen di `docs/` dan percakapan dengan user bahasa Indonesia.
- Tema gelap saja.
- Semua foto WebP, maksimal 500 KB per file, termasuk screenshot dan gambar dari internet.
- Foto asli ada di `../Photo`, di luar repo. Jangan masukkan ke repo.
- Gambar dari internet hanya yang berlisensi bebas. Catat sumbernya di `docs/CREDITS.md`.
- Peran di tiap project ditulis sesuai kontribusi nyata. Jangan dibesarkan.
- Animasi harus menghormati `prefers-reduced-motion`.

## Commit

Format `<jenis>: <ringkasan bahasa Inggris>`. Jenis: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`. Satu commit untuk satu perubahan. Jangan tambahkan baris atribusi.

Repo memakai object format SHA-256. Kalau perlu init ulang: `git init --object-format=sha256`.

## Setelah menyelesaikan langkah

1. Perbarui tabel status dan log di `docs/PROGRESS.md`.
2. Perbarui catatan yang terkait di vault Obsidian: `/Users/agas/Documents/Obsidian/Coding-Vault/Portfolio/`. Mulai dari `00 Portfolio Index.md`.
