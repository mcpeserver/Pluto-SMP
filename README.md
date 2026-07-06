# 🪐 Pluto SMP - Official Website

Halo! Selamat datang di repositori kode resmi **Website Pluto SMP**. Website ini dirancang khusus sebagai landing page informatif satu halaman (Single Page Informative Landing Page) untuk komunitas server Minecraft **Pluto SMP**. 

Mengusung tema **Space Fantasy Survival**, website ini menggabungkan keindahan pulau melayang Minecraft (*floating island*), petualangan antariksa (*galaxy adventure*), dan kristal magis (*crystal cave*) untuk menciptakan atmosfer penjelajahan yang hangat namun tetap modern dan profesional.

---

## 🚀 Tujuan Pembuatan Website

Website ini dibuat dengan beberapa tujuan utama:
1. **Pusat Informasi Resmi:** Memberikan informasi akses server (IP & Port) secara instan, akurat, dan mudah dipahami oleh pemain baru maupun lama.
2. **Kemudahan Akses (Crossplay):** Menyediakan tombol salin IP satu klik (*one-click Copy IP*) untuk pemain PC (Java Edition) dan pemain HP/Console (Bedrock Edition) lengkap dengan sistem notifikasi Toast.
3. **Peningkatan Komunitas:** Memperkenalkan fitur-fitur andalan server (Survival Economy, Crates, Trading, dll), regulasi resmi (*Rules*), serta donasi tingkat peringkat (*Rank System*).
4. **Performa Tinggi & SEO Friendly:** Dioptimalkan secara maksimal untuk kecepatan muat secepat kilat (Lighthouse Performance ≥95) dan indeks mesin pencari yang optimal (SEO = 100).

---

## 🎨 Preview Logo & Hero Image

* **Logo Resmi (`/public/logo.png`):** Logo game 3D bertuliskan "Pluto SMP" di atas balok rumput melayang Minecraft, lengkap dengan hiasan pedang kristal cyan, bunga, dan planet Pluto ungu di latar belakang.
* **Hero Background (`/public/hero-bg.webp`):** Pemandangan kosmis luar angkasa yang megah dengan pulau melayang Minecraft, nebula ungu tebal, gugusan bintang, dan kilauan aurora borealis yang estetik.

---

## 🛠️ Teknologi yang Digunakan

Website ini dibangun menggunakan teknologi mutakhir industri web modern untuk menjamin performa terbaik dan kemudahan pemeliharaan:

* **React (v19) & TypeScript:** Fondasi utama pengembangan web modular, interaktif, dengan pengetikan statis yang kuat (*type-safe*).
* **Vite:** Bundler super cepat untuk pengalaman pengembangan lokal yang instan dan hasil build produksi yang sangat optimal.
* **Tailwind CSS (v4):** Framework CSS modern untuk penataan gaya utilitas (*utility-first*) super presisi, responsif, dan performa tinggi tanpa CSS berlebih.
* **Motion (Framer Motion v12):** Engine animasi terbaik untuk menghidupkan elemen UI melalui efek transisi halus, mengambang (*floating*), hover bercahaya (*hover glow*), dan entri bertingkat (*staggered entrance*).
* **Lucide React:** Library ikon vektor yang modern, tajam, dan super ringan.
* **Google Fonts:** Menggunakan kombinasi font display **Space Grotesk** (tegas, bernuansa fiksi ilmiah) dan **Plus Jakarta Sans** (bersih, hangat, mudah dibaca).

---

## 📁 Struktur Folder & Penjelasan

Struktur proyek ini sangat bersih, terorganisir dengan baik, dan mudah untuk dipahami:

```text
/
├── public/                 # Aset statis yang diakses secara absolut oleh browser
│   ├── favicon.ico         # Ikon tab browser resmi
│   ├── logo.png            # Logo utama Pluto SMP (1:1)
│   ├── hero-bg.webp        # Background kosmis utama untuk Hero Section (16:9)
│   ├── background.webp     # Background halus untuk section tertentu (16:9)
│   ├── og-image.webp       # Gambar pratinjau saat link dibagikan di media sosial (16:9)
│   ├── robots.txt          # Panduan perayapan untuk mesin pencari (SEO)
│   ├── sitemap.xml         # Peta situs untuk mempermudah indeks mesin pencari (SEO)
│   └── manifest.webmanifest# Konfigurasi aplikasi web progresif (PWA)
│
├── src/                    # Folder utama kode sumber aplikasi
│   ├── components/         # Komponen UI modular yang dapat digunakan kembali
│   │   ├── Header.tsx      # Sticky Navigation Bar terintegrasi dengan Developer Bar
│   │   ├── Hero.tsx        # Bagian sambutan utama dengan logo floating dan CTA salin IP
│   │   ├── Features.tsx    # Daftar bento card fitur unggulan server
│   │   ├── Rules.tsx       # Timeline peraturan resmi server
│   │   ├── ServerInfo.tsx  # Informasi detail koneksi Java & Bedrock (Crossplay)
│   │   ├── Ranks.tsx       # Tampilan donasi tingkat peringkat (Rank) dengan link WhatsApp
│   │   ├── Tutorial.tsx    # Panduan video cara mengklaim wilayah (Claim Land)
│   │   ├── CtaClose.tsx    # Ajakan bertindak penutup dengan tombol Kembali ke Atas
│   │   ├── Footer.tsx      # Kaki halaman berisi hak cipta dan kredit pembuat
│   │   └── ToastContext.tsx# Sistem notifikasi pop-up kustom yang interaktif dan dinamis
│   │
│   ├── config/             # Pengaturan data terpusat aplikasi
│   │   └── site.ts         # SATU-SATUNYA file untuk mengubah semua data website!
│   │
│   ├── App.tsx             # File entry point utama penggabungan semua komponen
│   ├── index.css           # CSS global untuk import Tailwind CSS v4, Font, dan Glassmorphism
│   └── main.tsx            # Berkas inisialisasi React ke elemen DOM HTML
│
├── index.html              # Template dasar HTML utama (berisi meta tag SEO & Open Graph)
├── package.json            # Daftar dependensi modul dan skrip build proyek
├── tsconfig.json           # Konfigurasi kompiler TypeScript
└── vite.config.ts          # Pengaturan kompilasi dan plugin dari Vite
```

---

## 💻 Cara Menjalankan Project Secara Lokal

Ingin menguji atau menjalankan website ini di komputer Anda sendiri? Ikuti langkah mudah berikut:

1. **Prasyarat:** Pastikan komputer Anda sudah terinstal [Node.js](https://nodejs.org/) (disarankan versi 18 ke atas) dan npm.
2. **Kloning Repositori:**
   ```bash
   git clone <url-repositori-anda>
   cd <nama-folder-proyek>
   ```
3. **Instal Dependensi:**
   ```bash
   npm install
   ```
4. **Jalankan Mode Pengembangan:**
   ```bash
   npm run dev
   ```
   Setelah dijalankan, buka browser Anda dan akses halaman di `http://localhost:3000`.
5. **Kompilasi ke Produksi (Build):**
   ```bash
   npm run build
   ```
   Hasil kompilasi siap pakai akan berada di dalam folder `dist/`.

---

## 🔧 Panduan Kustomisasi & Konfigurasi

Anda tidak perlu membongkar puluhan file kode React hanya untuk mengganti informasi server. Semuanya telah dipusatkan agar sangat ramah pengguna!

### 1. Cara Mengubah Seluruh Data Server (IP, Port, Rank, dll)
Buka file `src/config/site.ts`. Anda akan melihat objek konfigurasi `siteConfig`. Cukup ubah nilai-nilai di dalamnya:
```typescript
export const siteConfig: SiteConfig = {
  name: "Pluto SMP",
  tagline: "Space Fantasy Survival",
  domain: "plutosmp.biz.id",
  // Ubah IP dan Port di sini:
  server: {
    java: {
      ip: "plutosmp.biz.id",
      port: "25558",
    },
    bedrock: {
      ip: "plutosmp.biz.id",
      port: "25558",
    },
  },
  // Data developer:
  developer: {
    name: "RAN DEV",
    phone: "0895602592430",
    portfolioUrl: "https://sfl.gl/x2ic",
  },
  // Tambah/Ubah list fitur, rules, maupun rank sesuai format yang ada!
};
```
*Semua tombol Copy IP, judul, tautan donasi, dan teks kontak admin di seluruh website akan otomatis terupdate!*

### 2. Cara Mengganti Logo Utama
Ganti file gambar di `/public/logo.png` dengan logo Pluto SMP baru Anda. Pastikan nama file tetap `logo.png` dan memiliki format aspek rasio kotak (1:1).

### 3. Cara Mengganti Background Utama (Hero)
Ganti file gambar di `/public/hero-bg.webp` dengan gambar latar belakang Minecraft baru Anda yang berkualitas tinggi (aspek rasio 16:9).

### 4. Cara Mengubah Metadata SEO & Judul Tab Browser
Buka file `index.html`. Anda dapat mengubah tag judul `<title>` dan meta tag deskripsi di dalam bagian `<head>` untuk meningkatkan performa SEO Google sesuai keinginan Anda.

---

## ☁️ Cara Deploy ke Vercel

Sangat mudah untuk mempublikasikan website ini ke Vercel agar dapat diakses oleh semua orang secara gratis:

1. Buat akun di [Vercel](https://vercel.com/) dan hubungkan dengan akun GitHub Anda.
2. Unggah kode proyek ini ke repositori baru di GitHub.
3. Di dashboard Vercel, klik **"Add New"** -> **"Project"**.
4. Impor repositori GitHub proyek ini.
5. Vercel akan mendeteksi secara otomatis bahwa ini adalah proyek **Vite**.
6. Klik **"Deploy"**. Selesai! Website Anda akan aktif dalam hitungan detik.

---

## 🛠️ Catatan Pengembangan (Development Notes)

* **Glassmorphic UI:** Semua panel menggunakan efek kaca transparan yang modern dengan memanfaatkan `backdrop-filter: blur(12px)` untuk memastikan teks di atas background gambar petualangan Minecraft tetap nyaman dibaca oleh mata.
* **Aksesibilitas Kontras Tinggi:** Semua teks menggunakan warna putih (`#ffffff`), off-white (`#f3f4f6`), atau abu-abu terang (`#d1d5db`) dengan latar belakang gelap pekat untuk menjaga rasio kontras yang sangat tinggi (A11Y Compliant).
* **Lighthouse Approved:** Penanganan gambar menggunakan lazy-loading bawaan browser, semua tag gambar menyertakan atribut deskriptif `alt` dan `referrerPolicy="no-referrer"` untuk performa optimal.

---

## 📜 Riwayat Perubahan (Changelog)

### v1.0.0 (6 Juli 2026)
* Rilis perdana website landing page Pluto SMP.
* Integrasi skema config sentralisasi di `src/config/site.ts`.
* Penambahan efek floating logo dan space glow.
* Implementasi sistem custom Toast notifikasi untuk Copy IP.
* Pembuatan struktur aset statis di `/public`.
* Pengoptimalan SEO dasar lengkap dengan Webmanifest, sitemap.xml, dan robots.txt.

---

## 🤝 Panduan Kontribusi & Laporan Bug

### Kontribusi (Contributing)
Punya ide fitur seru atau perbaikan desain untuk website Pluto SMP? Kami sangat terbuka untuk kontribusi!
1. Lakukan *Fork* pada repositori ini.
2. Buat branch baru untuk fitur Anda (`git checkout -b fitur-keren-saya`).
3. Lakukan commit perubahan Anda (`git commit -m 'Menambahkan fitur keren'`).
4. Push ke branch Anda (`git push origin fitur-keren-saya`).
5. Buat *Pull Request* baru di GitHub.

### Cara Melaporkan Bug (Issue Guide)
Jika Anda menemukan bug, error tampilan, atau kendala responsivitas:
1. Buka tab **Issues** di repositori GitHub ini.
2. Klik **New Issue**.
3. Jelaskan masalahnya secara detail: bagian mana yang rusak, jenis perangkat yang Anda gunakan (HP/Laptop), dan screenshot jika memungkinkan.
4. Kami akan segera memperbaikinya!

---

## 💖 Terima Kasih (Acknowledgements)

Terima kasih yang sebesar-besarnya kepada:
* **Seluruh Komunitas Pluto SMP** atas antusiasme dan dukungannya terhadap server ini.
* **Mojang Studios** sebagai pencipta Minecraft yang menginspirasi kreativitas tanpa batas ini.
* **RAN DEV** (WhatsApp: 0895602592430) atas rancangan visual dan rekayasa front-end yang responsif, estetis, dan profesional ini.

---

## ⚖️ Lisensi (License)

Proyek ini dilisensikan di bawah **Lisensi MIT** - Bebas digunakan, dimodifikasi, dan didistribusikan untuk kebutuhan komunitas Minecraft Anda.
