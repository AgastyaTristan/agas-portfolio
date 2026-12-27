# Plan website portfolio Agastya Tristan

Status: **plan di-ACC 27 Desember 2026**. Sedang di langkah 1, desain Figma. Kode tampilan baru ditulis setelah desain Figma di-ACC.

Progress harian ada di [PROGRESS.md](PROGRESS.md).

## 1. Tujuan

Website portfolio pribadi bertema gelap dengan rasa *culture* (rak piringan hitam, kaset VHS, arsip map) dan sentuhan pixel. Pengunjung harus langsung tahu dua hal: Agas membuat website dan Agas memotret.

Selesai berarti:

- Lima halaman (Home, About, Project, Gallery, Contact) berjalan di desktop dan mobile.
- Setiap project dan foto punya animasi scroll, animasi hover, dan pop-up detail.
- Semua foto berformat WebP dan tidak ada yang lebih dari 500 KB.
- `lint`, `build`, dan pengecekan ukuran gambar lolos.

## 2. Pembagian referensi

| Gambar referensi | Dipakai untuk | Yang diambil |
|---|---|---|
| 3. Han's Portfolio (rak vinyl) | Tema utama dan Home | Tulisan pixel besar di atas foto penuh, stiker oval, teks berjalan, kursor dan garis penghubung |
| 2. Akira Kurosawa (kaset VHS) | Project | Deretan punggung kaset, kaset tengah terbuka jadi cover, filter di atas |
| 1. Délavé (map bertab) | Gallery | Strip foto vertikal dengan tab map yang bisa dibuka |
| 4. About me (folder macOS) | About dan Contact | Foto tanpa background, judul seperti teks terseleksi, dock ikon skill, folder, menu klik kanan |

Pembagian untuk Project dan Gallery sudah dikonfirmasi.

## 3. Arah desain

### Warna

Diambil dari foto Hero (taman saat senja dengan VW kombi) dan foto Kecak, supaya foto dan website terasa satu dunia.

| Nama | Hex | Peran |
|---|---|---|
| Malam | `#15111E` | Background utama |
| Bukit | `#2A2340` | Panel dan permukaan pop-up |
| Senja | `#A58BC4` | Teks sekunder dan garis |
| Tulang | `#F4EEDF` | Teks utama dan tulisan pixel |
| Kombi | `#3FA7D6` | Link, fokus keyboard, seleksi teks |
| Kecak | `#E0402F` | Aksen utama |
| Mangga | `#F5B82E` | Stiker dan kursor |

Kontras teks dicek minimal 4,5:1.

### Huruf

- **Wordmark "Agastya Tristan"**: campuran script dan huruf tebal yang diubah jadi pixel, dibuat khusus sebagai SVG. Ini elemen paling menonjol di website.
- **Judul halaman**: Jersey 10. Menggantikan Pixelify Sans, yang huruf B dan G-nya sulit dibedakan.
- **Teks isi dan label**: Familjen Grotesk.

Semua font dimuat lewat `next/font`, jadi tidak ada request ke Google saat website dibuka.

### Animasi "agent merangkai website"

Beberapa kursor berlabel masuk ke layar dan membangun Home di depan pengunjung:

```text
 [layout]   menarik kotak hero       -> foto kombi muncul dari balok pixel
 [type]     mengetik per huruf       -> A g a s t y a  T r i s t a n
 [photo]    menyeret foto Agas       -> potongan foto jatuh ke posisinya
 [color]    menempel stiker          -> stiker oval menempel satu per satu
```

Aturannya:

- Berjalan sekitar 4 detik, hanya di Home, dan sekali per sesi browser.
- Ada tombol "Lewati". Klik, scroll, atau tombol keyboard apa pun juga langsung menyelesaikannya.
- Isi halaman sudah ada di HTML sejak awal, jadi mesin pencari dan pembaca layar tidak menunggu animasi.
- Setelah selesai, dua kursor tetap tinggal dan sesekali bergerak pelan. Di halaman lain hanya muncul satu kursor kecil di judul.
- Mobile memakai dua kursor. Untuk pengguna `prefers-reduced-motion`, halaman langsung tampil jadi.

## 4. Halaman

### Navbar dan footer

- Navbar: Home, About, Project, Gallery, Contact. Halaman aktif diberi blok seleksi biru. Di mobile menjadi menu layar penuh.
- Footer: teks berjalan, link sosial, kredit gambar, dan tahun.

### Home (`/`)

```text
+--------------------------------------------------+
| AT      Home  About  Project  Gallery  Contact   |
|                                                  |
|   (stiker)    foto Hero kombi, layar penuh       |
|        A g a s t y a                             |
|             T r i s t a n        [kursor: type]  |
|   [kursor: photo]        foto Agas tanpa bg      |
|  Web developer dan fotografer, Bandung           |
+--------------------------------------------------+
| teks berjalan                                    |
| 3 kaset project pilihan        -> semua project  |
| strip 4 foto                   -> semua foto     |
| ajakan kontak                                    |
+--------------------------------------------------+
```

### About (`/about`)

- Foto Photo1 tanpa background di sisi kiri, judul bergaya teks terseleksi, bio singkat.
- Dock ikon skill yang membesar saat hover, dengan nama skill. Daftarnya dari README profil GitHub Anda: TypeScript, JavaScript, React, Next.js, Tailwind, Three.js, Vite, Node.js, Express, HTML, CSS, Java, Python, Git, Figma, Vercel.
- Pendidikan dan pengalaman sebagai folder yang bisa dibuka.
- Photo2 dipakai utuh dengan background aslinya. Dinding hijau, rak buku, dan piringan hitamnya sangat cocok dengan tema.

### Project (`/project`)

- Deretan punggung kaset VHS. Scroll menggeser rak, kaset di tengah berputar memperlihatkan cover.
- Hover: kaset terangkat dan sedikit miring. Klik: pop-up detail.
- Filter: Semua, Web, Game, Data, Video.
- Bisa digeser dengan drag, tombol panah, dan keyboard. Di mobile memakai swipe.

### Gallery (`/gallery`)

- Empat strip foto vertikal bertab seperti map arsip. Strip yang disorot melebar, sisanya merapat.
- Scroll membuka map satu per satu. Klik membuka foto penuh dengan judul, cerita, dan data kamera.
- Tahun dan kamera diambil dari EXIF asli. Tiga foto memakai Sony A7 II dengan lensa manual (2023 sampai 2024) dan satu foto iPhone 15 Pro (2026).
- Foto baru cukup ditambah di satu file data.

### Contact (`/contact`)

Empat folder bergaya desktop. Klik kanan atau tombol "Salin" menyalin isinya.

| Kontak | Isi | Link |
|---|---|---|
| Instagram | a.n.agastya | `instagram.com/a.n.agastya` |
| Email | agastya1203@gmail.com | `mailto:` |
| LinkedIn | agasss | `linkedin.com/in/agasss` |
| Telepon | 085719846846 | WhatsApp `wa.me/6285719846846` |

### Pop-up detail

- Memakai elemen `<dialog>` bawaan browser: bisa ditutup dengan Esc, klik di luar, atau tombol tutup. Fokus keyboard kembali ke item yang diklik.
- Ada tombol sebelumnya dan berikutnya.
- Setiap pop-up punya alamat sendiri, misalnya `/project?open=cerberus`, jadi bisa dibagikan.

## 5. Daftar project

Diambil dari GitHub dan data portfolio lama Anda. Peran ditulis sesuai kontribusi yang terlihat.

| # | Project | Jenis | Tahun | Peran | Link |
|---|---|---|---|---|---|
| 1 | Cerberus Racing Team ITB Website | Web | 2026 | Developer utama | cerberusracingitb.com |
| 2 | TEDxITB 9.0 | Web | 2026 | Front end, halaman About dan beberapa bagian lain | tedxitb.id |
| 3 | Parade Wisuda April 2026 | Web | 2026 | Front end | wispril2026.wisudaitb.id |
| 4 | Nangor Blast | Game | 2026 | Developer, tim 4 orang (Java Swing) | Repo |
| 5 | Kotak Nusantara | Game | 2026 | Programmer (Ren'Py) | fayzasy.github.io/KotakNusantara |
| 6 | DSC Logika UI 2026 | Data | 2026 | Eksperimen dan training model | Repo |
| 7 | Luck or Logic | Web | 2025 | Front end, tim intern KSEP | luck-or-logic-deploy.vercel.app |
| 8 | Teaser IMPACT 6.0 | Video | 2026 | Konsep, video, editing | Instagram Reel |
| 9 | Teaser OGG FITB 2026 | Video | 2026 | Konsep | Instagram Reel |
| 10 | Teaser Aku Masuk ITB 2026 | Video | 2026 | Videografer dan dekorasi | Instagram Reel |
| 11 | Teaser Parade Wisuda Oktober 2025 | Video | 2025 | Ide dan videografer | Instagram Reel |

Daftar ini sudah dikonfirmasi. Tidak dimasukkan: modul GDGOC, portfolio lama, tugas KIPP, `project-adis`, tugas C IF1210, dan DATATERA (repo private).

Cover project web dan game memakai screenshot aslinya. Cover video memakai frame teaser. Kalau Instagram tidak bisa diakses, saya buatkan cover tipografi sampai Anda mengirim gambarnya.

## 6. Aturan gambar

Hasil uji coba di komputer ini:

| Sumber | Asli | WebP | Catatan |
|---|---|---|---|
| Hero | 740 KB | 253 KB | Lebar 2400 px |
| Gallery1 | 8,7 MB | 140 KB | Lebar 1600 px |
| Gallery2 | 13 MB | 175 KB | Lebar 1600 px |
| Gallery3 | 8,1 MB | 208 KB | Lebar 1600 px |
| Gallery4 | 8,7 MB | 441 KB | Lebar 1400 px, perlu target ukuran khusus karena detail daunnya |
| Photo1 tanpa background | 424 KB | 102 KB | WebP transparan, jadi PNG tidak diperlukan |

- Background dihapus secara lokal dengan Vision bawaan macOS. Foto Anda tidak diunggah ke layanan mana pun.
- Tepi potongan foto dibersihkan lalu dicek di atas warna background asli website, karena hasil uji masih menyisakan garis terang tipis.
- Potongan Photo1 lebarnya hanya 621 px, jadi ditampilkan paling lebar sekitar 420 px di desktop supaya tetap tajam.
- 300 sampai 500 KB dianggap batas atas. File yang sudah tajam di bawah itu tidak dibesarkan.
- `npm run check:images` gagal kalau ada foto non-WebP atau gambar di atas 500 KB. Batas ini juga berlaku untuk screenshot dan gambar dari internet.
- Foto asli tetap di folder `Photo` dan tidak masuk repo. EXIF dibuang dari file hasil.
- Gambar pelengkap hanya dari sumber berlisensi bebas (Unsplash, Pexels, atau CC0). Sumber dan lisensinya dicatat di `docs/CREDITS.md`.
- Ikon skill disimpan lokal sebagai SVG.

## 7. Teknologi

| Bagian | Pilihan |
|---|---|
| Framework | Next.js 16.5 (App Router), React 19, TypeScript strict |
| Styling | Tailwind CSS 4 |
| Animasi | Motion, ditambah CSS untuk hover |
| Gambar | `next/image`, konversi dengan `cwebp` |
| Data | File TypeScript di `src/data`, tanpa database |
| Hosting | Siap untuk Vercel |

```text
src/
  app/            layout, Home, about, project, gallery, contact
  components/     navbar, footer, dialog, kursor agent, rak kaset, map foto
  data/           profil, project, gallery, skill, pengalaman
public/
  images/         semua WebP
  icons/          SVG skill
scripts/          pengecekan ukuran gambar
docs/             PLAN.md, CREDITS.md
```

## 8. Langkah pengerjaan

Setiap langkah berakhir dengan website yang bisa dijalankan dan minimal satu commit.

| # | Langkah | Selesai kalau | Commit |
|---|---|---|---|
| 0 | Init project, git, remote | Lint dan build lolos (**sudah**) | `chore: init Next.js project with TypeScript and Tailwind` |
| 1 | **Desain Figma**: warna, huruf, komponen, lima halaman desktop, versi mobile, pop-up, dan alur animasi | **Desain di-ACC** | `docs: add Figma design reference` |
| 2 | Baca panduan Next.js 16 di `node_modules/next/dist/docs`, hapus file contoh, pasang Motion | Build lolos | `chore: remove starter files and add motion` |
| 3 | Hapus background, konversi WebP, buat pengecekan ukuran | `check:images` lolos dan tepi foto bersih di background gelap | `feat: add optimized photos` dan `test: add image size check` |
| 4 | Warna, font, navbar, footer, lima halaman kosong | Navigasi jalan di desktop dan mobile | `feat: add theme, navbar and footer` |
| 5 | Data profil, project, gallery, skill | Tipe data lolos TypeScript | `feat: add portfolio content` |
| 6 | Home: hero, wordmark pixel, teks berjalan, cuplikan | Tampilan jadi tanpa animasi pun sudah bagus | `feat: add home page` |
| 7 | Animasi kursor agent | Bisa dilewati, sekali per sesi, mode reduced motion aman | `feat: add agent cursor intro` |
| 8 | Pop-up detail | Esc, fokus, dan alamat bisa dibagikan | `feat: add detail dialog` |
| 9 | Project: rak VHS, filter, cover | 11 project tampil dan semua link hidup | `feat: add project shelf` |
| 10 | Gallery: map bertab | 4 foto tampil dengan data kamera | `feat: add gallery` |
| 11 | About dan Contact | Dock skill, folder, tombol salin jalan | `feat: add about page` dan `feat: add contact page` |
| 12 | SEO, gambar preview saat link dibagikan, favicon, performa | Lighthouse minimal 90 untuk performa mobile dan 95 untuk aksesibilitas | `perf: ...` dan `feat: add metadata` |
| 13 | Cek akhir di 375, 768, dan 1440 px, README | Tidak ada error console dan tidak ada scroll samping | `fix: ...` dan `docs: add README` |

File desain: https://www.figma.com/design/5JVOQJRBhWcNNmUtRqkNdP

Langkah 2 dan seterusnya menunggu ACC desain. Setelah langkah 6 (Home) dan 9 (Project) saya kirim screenshot supaya hasilnya bisa dicocokkan dengan Figma.

## 9. Aturan commit

Format: `<jenis>: <ringkasan singkat>` dalam bahasa Inggris. Jenis yang dipakai: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`. Satu commit untuk satu perubahan.

## 10. Keputusan

| Hal | Keputusan |
|---|---|
| Gaya Gallery | Map bertab Délavé |
| Jurusan | Sistem dan Teknologi Informasi ITB, ditulis "Information Systems and Technology" |
| Daftar project | 11 project di bagian 5 |
| Bahasa website | Inggris penuh, termasuk stiker dan teks berjalan |
| Lokasi | Bandung, mengikuti profil GitHub (pilihan saya, bisa dikoreksi) |
| Link Cerberus | https://cerberusracingitb.com/ |
| Urutan kerja | Desain Figma dulu, di-ACC, baru coding |

Catatan: nomor telepon dan email akan terlihat publik, di website maupun di repo yang juga publik.
