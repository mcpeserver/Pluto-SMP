# 🤝 Panduan Kontribusi (Contributing Guide)

Terima kasih telah meluangkan waktu untuk membaca panduan ini! Kontribusi dari komunitas dan sesama developer adalah hal yang membuat **Pluto SMP** semakin luar biasa. 

Kami sangat mengapresiasi setiap kontribusi Anda, mulai dari melaporkan kesalahan penulisan teks (*typo*), membenarkan bug tata letak (*layout glitch*), merapikan animasi, hingga menyarankan fitur baru yang ramah performa.

Berikut adalah panduan langkah demi langkah untuk berkontribusi di proyek ini dengan gaya yang profesional dan terorganisir.

---

## 🛠️ Alur Kontribusi Standard

Kami menggunakan alur standar GitHub Flow. Silakan ikuti langkah-langkah di bawah ini:

1. **Fork Repositori Ini:**
   Klik tombol **Fork** di pojok kanan atas halaman repositori GitHub ini untuk menyalin proyek ke akun Anda sendiri.
   
2. **Kloning ke Lokal:**
   Kloning hasil fork tersebut ke komputer lokal Anda:
   ```bash
   git clone https://github.com/USERNAME/website.git
   cd website
   ```

3. **Buat Branch Baru:**
   Buat branch baru dengan nama yang mendeskripsikan perubahan Anda secara singkat (gunakan tanda hubung):
   ```bash
   git checkout -b fitur/tambah-animasi-scroll
   # atau untuk perbaikan bug:
   git checkout -b bugfix/perbaiki-kontras-footer
   ```

4. **Lakukan Perubahan & Pengujian:**
   Silakan lakukan perubahan kode. Selalu uji perubahan tersebut secara lokal dengan menjalankan:
   ```bash
   npm run dev
   ```
   Pastikan tidak ada error kompilasi dan linter berjalan lancar:
   ```bash
   npm run lint
   ```

5. **Commit Perubahan:**
   Commit hasil kerja Anda dengan pesan commit yang jelas, ringkas, dan berbahasa Indonesia atau Inggris:
   ```bash
   git commit -m "feat: menambah animasi scroll halus di navigasi"
   ```

6. **Push ke GitHub:**
   Kirim branch baru Anda ke repositori hasil fork di GitHub:
   ```bash
   git push origin fitur/tambah-animasi-scroll
   ```

7. **Buat Pull Request (PR):**
   Kembali ke repositori asli di GitHub. Anda akan melihat tombol **"Compare & pull request"**. Berikan judul PR yang jelas dan deskripsi mengenai apa saja perubahan yang Anda lakukan.

---

## 📋 Pedoman Kode & Desain

Untuk menjaga kualitas desain visual dan kebersihan kode, harap perhatikan poin-poin berikut:

* **Pusat Konfigurasi:** Jangan melakukan *hardcode* teks server seperti IP, Port, tautan donasi, maupun kontak WhatsApp di komponen UI langsung. Semuanya wajib disalurkan melalui `src/config/site.ts`.
* **Desain Responsif:** Pastikan perubahan Anda diuji di layar HP (*Mobile*), Tablet, dan Laptop/Desktop. Jangan sampai ada elemen yang meluap keluar layar (*overflow*) atau teks bertabrakan.
* **Performa Ringan:** Gunakan animasi Framer Motion secara bijak. Hindari memicu render ulang (*re-render*) yang tidak perlu di komponen React.
* **Ikon Konsisten:** Semua ikon baru wajib diimpor dari `lucide-react`. Dilarang mengunggah ikon kustom berbentuk SVG mentah jika versi Lucide sudah menyediakannya.

---

## 🐛 Cara Melaporkan Masalah (Issue Guide)

Jika Anda menemukan bug tetapi tidak memiliki waktu atau belum tahu cara memperbaikinya, Anda dapat melaporkannya melalui tab **Issues**:

1. Periksa tab **Issues** untuk memastikan masalah tersebut belum pernah dilaporkan oleh orang lain.
2. Jika belum ada, klik tombol **New Issue**.
3. Berikan judul yang informatif, contoh: `[BUG] Teks Donasi Rank Nebula Terpotong di Layar iPhone SE`.
4. Berikan deskripsi yang lengkap:
   * Apa masalahnya?
   * Bagaimana cara memicu masalah tersebut? (Langkah reproduksi)
   * Apa tipe perangkat dan browser yang Anda gunakan?
   * Tambahkan screenshot jika ada untuk mempermudah identifikasi masalah.

Kami sangat berterima kasih atas kontribusi Anda dalam menjaga kualitas website resmi Pluto SMP! Selamat ngoding! 🪐
