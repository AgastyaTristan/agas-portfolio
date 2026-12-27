# Plan website portfolio Agastya Tristan

Status: **plan di-ACC 27 Desember 2026**, lalu direvisi tiga kali di hari yang sama (satu halaman; hero, warna, dan Contact; lalu ukuran tulisan hero). **Desain Figma di-ACC 27 Desember 2026.** Coding dimulai dari langkah 2.

Progress harian ada di [PROGRESS.md](PROGRESS.md).

## 1. Tujuan

Website portfolio pribadi bertema gelap dengan rasa *culture* (rak piringan hitam, kaset VHS, arsip map) dan sentuhan pixel. Pengunjung harus langsung tahu dua hal: Agas membuat website dan Agas memotret.

Selesai berarti:

- Satu halaman dengan lima section (Home, About, Project, Gallery, Contact) berjalan di desktop dan mobile.
- Setiap project dan foto punya animasi scroll, animasi hover, dan pop-up detail.
- Semua foto berformat WebP dan tidak ada yang lebih dari 500 KB.
- `lint`, `build`, dan pengecekan ukuran gambar lolos.

## 2. Pembagian referensi

| Gambar referensi | Dipakai untuk | Yang diambil |
|---|---|---|
| 3. Han's Portfolio (rak vinyl) | Tema utama dan Home | Tulisan pixel besar di atas foto penuh, teks berjalan, kursor |
| 2. Akira Kurosawa (kaset VHS) | Project | Deretan punggung kaset, kaset tengah terbuka jadi cover, filter di atas |
| 1. Délavé (map bertab) | Gallery | Map berwarna bertab yang tertutup, terbuka saat hover |
| 4. About me (folder macOS) | About | Foto tanpa background, judul seperti teks terseleksi, dock ikon skill, folder |

Pembagian untuk Project dan Gallery sudah dikonfirmasi. Contact memakai konsep sendiri, yaitu sisi belakang kartu pos (lihat bagian 4).

## 3. Arah desain

### Warna

Diambil dari foto Hero (taman saat senja dengan VW kombi) dan foto Kecak, supaya foto dan website terasa satu dunia. Di revisi 2 semua warna dibuat lebih kalem supaya nyaman di mata.

| Nama | Hex | Peran |
|---|---|---|
| Malam | `#1A1720` | Background utama, teks di atas warna aksen |
| Bukit | `#272230` | Panel, teks berjalan, permukaan pop-up |
| Senja | `#B5A6C9` | Teks sekunder dan garis |
| Tulang | `#EBE3D5` | Teks utama, tulisan pixel, kartu pos Contact |
| Kombi | `#8DB4C6` | Link, fokus keyboard, seleksi teks |
| Kecak | `#C8705F` | Aksen utama |
| Mangga | `#DDB36C` | Tombol utama dan kursor |

Kontras teks dicek minimal 4,5:1, dan minimal 3:1 untuk nama besar di atas foto Hero. Teks di atas Kombi, Kecak, Mangga, dan Senja selalu memakai Malam, karena Tulang di atas warna itu tidak lolos.

### Huruf

- **Wordmark "Agastya Tristan"**: satu huruf script tebal (Snell Roundhand Black) yang diubah jadi pixel, disimpan sebagai SVG. Kedua kata dan logo "AT" memakai huruf yang sama. Ini elemen paling menonjol di website.
- **Judul section**: Jersey 10. Menggantikan Pixelify Sans, yang huruf B dan G-nya sulit dibedakan.
- **Teks isi dan label**: Familjen Grotesk.

Semua font dimuat lewat `next/font`, jadi tidak ada request ke Google saat website dibuka.

### Animasi "swarm rebuild"

Mengikuti gaya "Swarm Rebuild" dari video contoh Agas. Potongan tidak dibawa terbang, tetapi digambar di tempatnya seperti di Figma. Totalnya sekitar 3,2 detik:

```text
 0,0 - 0,7 detik  kawanan kursor berputar mengelilingi logo AT
 0,7 - 1,8 detik  kursor menyebar, menarik kotak foto, logo, menu, dan teks berjalan; kotak abu-abu berubah jadi isinya
 1,4 - 2,6 detik  nama dan kalimat diketik di dalam bingkainya, tombol digambar
 2,1 - 3,1 detik  Agastya lalu Tristan ditarik dari kecil ke ukuran penuh
 sampai 3,2 detik kursor memudar, dua kursor tetap tinggal
```

Satu potongan digambar satu kursor: 13 di laptop, 9 di HP, ditambah beberapa kursor pengiring. Bingkai membawa label ukuran seperti di Figma. Garis bantu, penggaris, dan garis rata kiri merah ikut muncul sebentar (penggaris dan garis merah hanya di laptop).

Aturannya:

- Berjalan setiap kali halaman dimuat, termasuk reload. Reload selalu mulai lagi dari atas. Link ke section atau pop-up dan tombol kembali langsung ke tempatnya.
- Scroll ditahan sampai animasi selesai. Klik, tap, Escape, Enter, atau Tab langsung menyelesaikannya. Tombol Skip tidak ada karena animasinya singkat.
- Isi halaman sudah ada di HTML sejak awal, jadi mesin pencari dan pembaca layar tidak menunggu animasi.
- Setelah selesai, dua kursor tetap tinggal dan sesekali bergerak pelan. Di section lain hanya muncul satu kursor kecil di judul.
- Untuk pengguna `prefers-reduced-motion`, halaman langsung tampil jadi.

## 4. Isi halaman

### Navbar dan footer

- Navbar: Home, About, Project, Gallery, Contact. Section aktif diberi blok seleksi biru. Di mobile menjadi menu layar penuh.
- Footer: teks berjalan, link sosial, kredit gambar, dan tahun.

Seluruh isi ada di satu alamat, `/`. Menu navbar menggulir ke section-nya, dan alamat berubah menjadi `/#about`, `/#project`, `/#gallery`, atau `/#contact`. Blok biru di navbar pindah mengikuti section yang sedang dilihat.

```text
+--------------------------------------------------+
| AT      Home  About  Project  Gallery  Contact   |  navbar menempel
|  Home     foto kombi, Agastya Tristan, kursor    |
+--------------------------------------------------+
| teks berjalan                                    |
| About     foto, bio, dock skill, riwayat         |
| Project   rak 11 kaset                           |
| Gallery   4 map tertutup                         |
| Contact   kartu pos dengan 4 kontak              |
| footer                                           |
+--------------------------------------------------+
```

Cuplikan project, cuplikan foto, dan ajakan kontak yang dulu ada di Home dihapus, karena section aslinya sekarang ada di halaman yang sama.

### Home

- Foto kombi layar penuh, tulisan "Agastya Tristan" besar dalam dua baris, satu kalimat pembuka, dua tombol, dan dua kursor agent. Tidak ada foto diri dan tidak ada label Projects, Gallery, atau About me.
- Ukuran di desktop 1440 px: "Agastya" selebar 990 px, kalimat pembuka 48 px, tombol 16 px, menu navbar 20 px. Di mobile: nama selebar layar, kalimat 30 px. Hanya nama yang dibuat besar.
- Di mobile foto kombi utuh di atas, kalimat dan tombol di bawahnya.

### About

- Foto Photo1 tanpa background di sisi kiri, judul bergaya teks terseleksi, bio singkat.
- Dock ikon skill yang membesar saat hover, dengan nama skill. Daftarnya dari README profil GitHub Anda: TypeScript, JavaScript, React, Next.js, Tailwind, Three.js, Vite, Node.js, Express, HTML, CSS, Java, Python, Git, Figma, Vercel.
- Riwayat dalam tiga folder: Student teams, Study, Photography. Klik folder mengganti isi panel di sebelahnya, jadi halaman tidak memanjang. Di mobile tampil tiga teratas, dan "See all 8" membuka sisanya di tempat.
- Photo2 tampil utuh dengan background aslinya di dalam folder Photography.

### Project

- Deretan punggung kaset yang bisa digeser ke samping. Kaset muncul satu per satu, dan satu kaset selalu terbuka memperlihatkan cover.
- Hover: kaset berputar memperlihatkan cover. Klik: pop-up detail. Di HP: ketukan pertama membuka kaset, ketukan kedua membuka detail.
- Filter: All, Web, Game, Data, Video.
- Bisa digeser dengan trackpad, tombol panah, dan keyboard. Di mobile memakai swipe. Rak berputar tanpa ujung, kecuali hasil filter yang muat di satu layar.

### Gallery

- Empat map berwarna yang tertutup. Yang terlihat hanya judul dan tahun di tabnya, tanpa foto.
- Hover atau fokus keyboard: map melebar dan fotonya muncul, map lain merapat. Kursor pergi: map menutup lagi.
- Klik saat map terbuka: pop-up dengan foto penuh, cerita, dan data kamera.
- Mobile tidak punya hover. Ketukan pertama membuka map, ketukan pada foto membuka pop-up.
- Scroll menggeser map masuk satu per satu dalam keadaan tertutup.
- Tahun dan kamera diambil dari EXIF asli. Tiga foto memakai Sony A7 II dengan lensa manual (2023 sampai 2024) dan satu foto iPhone 15 Pro (2026).
- Foto baru cukup ditambah di satu file data.

### Contact

Sisi belakang kartu pos, tanpa foto diri. Kiri berisi "Say hi", satu kalimat, tombol "Write an email", dan tanda tangan "Agastya". Kanan berisi prangko foto kombi, cap pos "Bandung", dan empat baris kontak.

- Isi kontak ditulis 42 px di desktop dan 26 px di mobile.
- Klik pada baris membuka link. Tombol "Copy" di tiap baris menyalin isinya, lalu berubah menjadi "Copied".
- Hover memberi warna Mangga pada baris.
- Inspirasi: halaman kontak Hypergiant dan .Flaw Gallery di Awwwards (kertas bergaris, baris kontak besar) serta kumpulan footer.design (kontak menjadi judul).

| Kontak | Isi | Link |
|---|---|---|
| Instagram | a.n.agastya | `instagram.com/a.n.agastya` |
| Email | agastya1203@gmail.com | `mailto:` |
| LinkedIn | agasss | `linkedin.com/in/agasss` |
| Telepon | 085719846846 | WhatsApp `wa.me/6285719846846` |

### Pop-up detail

- Memakai elemen `<dialog>` bawaan browser: bisa ditutup dengan Esc, klik di luar, atau tombol tutup. Fokus keyboard kembali ke item yang diklik.
- Ada tombol sebelumnya dan berikutnya.
- Setiap pop-up punya alamat sendiri, misalnya `/?open=cerberus`, jadi bisa dibagikan.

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
  app/            layout dan satu halaman
  components/     section, navbar, footer, dialog, kursor agent, rak kaset, map foto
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
| 1 | **Desain Figma**: warna, huruf, komponen, satu halaman desktop, versi mobile, pop-up, dan alur animasi | **Desain di-ACC** | `docs: add Figma design reference` |
| 2 | Baca panduan Next.js 16 di `node_modules/next/dist/docs`, hapus file contoh, pasang Motion | Build lolos | `chore: remove starter files and add motion` |
| 3 | Hapus background, konversi WebP, buat pengecekan ukuran | `check:images` lolos dan tepi foto bersih di background gelap | `feat: add optimized photos` dan `test: add image size check` |
| 4 | Warna, font, navbar, footer, lima section kosong | Navigasi jalan di desktop dan mobile | `feat: add theme, navbar and footer` |
| 5 | Data profil, project, gallery, skill | Tipe data lolos TypeScript | `feat: add portfolio content` |
| 6 | Home: hero, wordmark pixel, teks berjalan | Tampilan jadi tanpa animasi pun sudah bagus | `feat: add home section` |
| 7 | Animasi kursor agent | Bisa dilewati, sekali per sesi, mode reduced motion aman | `feat: add agent cursor intro` |
| 8 | Pop-up detail | Esc, fokus, dan alamat bisa dibagikan | `feat: add detail dialog` |
| 9 | Project: rak VHS, filter, cover | 11 project tampil dan semua link hidup | `feat: add project shelf` |
| 10 | Gallery: map bertab | Foto hanya muncul saat hover, fokus, atau ketukan, dan data kamera tampil di pop-up | `feat: add gallery` |
| 11 | About dan Contact | Dock skill, folder, tombol salin jalan | `feat: add about section` dan `feat: add contact section` |
| 12 | SEO, gambar preview saat link dibagikan, favicon, performa | Lighthouse minimal 90 untuk performa mobile dan 95 untuk aksesibilitas | `perf: ...` dan `feat: add metadata` |
| 13 | Cek akhir di 375, 768, dan 1440 px, README | Tidak ada error console dan tidak ada scroll samping | `fix: ...` dan `docs: add README` |

File desain: https://www.figma.com/design/5JVOQJRBhWcNNmUtRqkNdP

Desain sudah di-ACC, jadi coding berjalan mulai langkah 2. Setelah langkah 6 (Home) dan 9 (Project) saya kirim screenshot supaya hasilnya bisa dicocokkan dengan Figma.

## 9. Aturan commit

Format: `<jenis>: <ringkasan singkat>` dalam bahasa Inggris. Jenis yang dipakai: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`. Satu commit untuk satu perubahan.

## 10. Keputusan

| Hal | Keputusan |
|---|---|
| Struktur | Satu halaman dibagi lima section, bukan lima halaman |
| Gaya Gallery | Map bertab Délavé, foto baru muncul saat hover |
| Tulisan nama | Satu huruf script untuk seluruh nama |
| Jurusan | Sistem dan Teknologi Informasi ITB, ditulis "Information Systems and Technology" |
| Daftar project | 11 project di bagian 5 |
| Hero | Tanpa foto diri dan tanpa label pintasan |
| Warna | Palet kalem di bagian 3 |
| Contact | Kartu pos tanpa foto diri, kontak ditulis besar |
| Bahasa website | Inggris penuh, termasuk teks berjalan |
| Lokasi | Bandung, mengikuti profil GitHub (pilihan saya, bisa dikoreksi) |
| Link Cerberus | https://cerberusracingitb.com/ |
| Urutan kerja | Desain Figma dulu, di-ACC, baru coding |

Catatan: nomor telepon dan email akan terlihat publik, di website maupun di repo yang juga publik.
