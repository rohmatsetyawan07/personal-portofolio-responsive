# Dokumentasi Tugas Individu — Responsive Personal Portfolio

**Mata Kuliah:** Pemrograman Berbasis Web (Pertemuan 07 — Responsive Web Design)  
**Dosen Pengampu:** Jumail, M.Sc.  
**Nama:** Rohmat Setyawan Susanto  
**Program Studi:** Teknik Informatika (Semester 5) — Universitas Muhammadiyah Jakarta  
**IPK:** 3.50 / 4.00  

---

## 1. Struktur Folder Proyek

```text
personal-portfolio/
├── index.html                 # Struktur semantik HTML (Home, About Me, Skills, Projects)
├── css/
│   └── style.css              # Styling Mobile-First, Flexbox, CSS Grid, & Media Query
├── js/
│   └── script.js              # Toggle menu mobile, active nav scroll, & lightbox proyek
├── img/
│   ├── FotoRohmat.jpeg        # Foto profil Rohmat Setyawan Susanto
│   ├── project-ecommerce.jpg  # Screenshot asli proyek Website E-Commerce
│   ├── project-absensi.jpg    # Screenshot asli proyek Sistem Absensi Digital
│   └── project-pos.png        # Screenshot asli proyek Aplikasi Point of Sale (POS)
├── screenshots/
│   ├── desktop.png            # Hasil uji tampilan Desktop (1366px, 3 kolom)
│   ├── tablet.png             # Hasil uji tampilan Tablet (768px, 2 kolom)
│   └── mobile.png             # Hasil uji tampilan Mobile (375px, 1 kolom + hamburger)
└── DOKUMENTASI.md             # Dokumentasi breakpoint, teknik layout, dan hasil uji
```

---

## 2. Daftar Proyek & Tech Stack

1. **Website E-Commerce** (`img/project-ecommerce.jpg`)  
   Tech Stack: `HTML`, `CSS`, `JS`, `PHP`
2. **Sistem Absensi Digital** (`img/project-absensi.jpg`)  
   Tech Stack: `HTML`, `JS`, `CSS`, `PHP`, `Python`, `MySQL`
3. **Aplikasi Point of Sale (POS)** (`img/project-pos.png`)  
   Tech Stack: `Node.js`, `Next.js`, `React & React DOM`, `TypeScript`

---

## 3. Penerapan Prinsip Responsive Web Design

### A. Meta Viewport (`index.html`)
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
- `width=device-width` memastikan lebar layout mengikuti lebar layar perangkat.
- `initial-scale=1.0` menjaga skala awal halaman pada 100% agar teks tidak mengecil otomatis di smartphone.

### B. Pendekatan Mobile-First & Breakpoint (`css/style.css`)
Seluruh styling dasar ditulis untuk layar kecil (**Mobile**) terlebih dahulu, lalu diperluas secara bertahap menggunakan `@media (min-width: ...)` saat ruang layar bertambah:

| Rentang Layar | Media Query | Perubahan Layout |
| :--- | :--- | :--- |
| **Mobile** (`< 768px`) | Aturan default (tanpa media query) | Semua konten **1 kolom** (`.hero-grid`, `.about-grid`, `.card-grid`), tombol **hamburger menu** (`.nav-toggle`) aktif, menu tampil vertikal saat diklik. |
| **Tablet** (`>= 768px`) | `@media (min-width: 768px)` | Tombol hamburger disembunyikan, navigasi tampil horizontal (Flexbox), grid Skills & Projects menjadi **2 kolom** (`repeat(2, 1fr)`), footer sejajar kiri-kanan. |
| **Desktop** (`>= 1024px`) | `@media (min-width: 1024px)` | Hero menjadi **2 kolom** (`1.25fr 0.75fr`), About Me menjadi **2 kolom** (`1.3fr 0.9fr`), grid Skills & Projects menjadi **3 kolom** (`repeat(3, 1fr)`), lebar konten dibatasi `max-width: 1120px`. |

### C. Teknik Layout: Flexbox vs CSS Grid
Keduanya digunakan bersama sesuai karakteristik konten:

1. **Flexbox (Layout 1 Dimensi):**
   - `.navbar`: menyusun logo di kiri dan daftar menu di kanan (`justify-content: space-between; align-items: center; flex-wrap: wrap;`).
   - `.hero-actions`: menyusun tombol aksi (*Lihat Proyek* & *Tentang Saya*) agar fleksibel dan turun baris rapi jika ruang sempit.
   - `.tag-list`: menyusun daftar badge skill & tech stack dengan `flex-wrap: wrap` sehingga tidak menyebabkan horizontal overflow.
   - `.footer-content`: beralih dari `flex-direction: column` (Mobile) ke `flex-direction: row` (Tablet & Desktop).

2. **CSS Grid (Layout 2 Dimensi):**
   - `.card-grid` (dipakai pada `.skills-grid` dan `.projects-grid`): mengatur susunan kartu dari `1fr` → `repeat(2, 1fr)` → `repeat(3, 1fr)`.
   - `.hero-grid` dan `.about-grid`: mengatur tata letak teks dan media/kartu ringkasan akademik (termasuk IPK 3.50) secara proporsional.

### D. Flexible Images
Semua `<img>` menerapkan `max-width: 100%; height: auto; display: block;`, sementara thumbnail proyek berada di dalam frame `aspect-ratio: 16 / 9` dengan `object-fit: contain` agar seluruh tampilan screenshot proyek terbaca utuh tanpa terpotong dan tinggi kartu tetap seragam.

---

## 4. Interaksi JavaScript (`js/script.js`)

1. **Navigasi Mobile (Hamburger Menu):** mengubah class `.open` pada `#navMenu` dan atribut `aria-expanded` saat `#navToggle` diklik, serta menutup menu otomatis ketika link diklik.
2. **Active Navigation Highlight:** menandai link navigasi yang sesuai dengan section yang sedang dibaca pengguna saat scroll.
3. **Modal Pratinjau Proyek (Lightbox):** menampilkan gambar proyek ukuran penuh ketika thumbnail proyek diklik (dapat ditutup lewat tombol `×`, klik area luar, atau tombol `Esc`).

---

## 5. Hasil Pengujian Multi-Perangkat

Pengujian dilakukan menggunakan Google Chrome pada 5 ukuran layar:

| Ukuran Layar | Kategori Perangkat | Overflow Horizontal | Kolom Kartu | Navigasi | Status Gambar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `375 × 667` | Smartphone kecil | Tidak ada (`375px`) | 1 kolom | Hamburger aktif | Rapi, tidak melebar |
| `414 × 896` | Smartphone besar | Tidak ada (`414px`) | 1 kolom | Hamburger aktif | Rapi, tidak melebar |
| `768 × 1024` | Tablet | Tidak ada (`768px`) | 2 kolom | Horizontal | Rapi, 2 kolom |
| `1366 × 768` | Laptop | Tidak ada (`1366px`) | 3 kolom | Horizontal | Rapi, 3 kolom |
| `1920 × 1080` | Desktop | Tidak ada (`1920px`) | 3 kolom | Horizontal | Rapi, terpusat (`1120px`) |

### Screenshot Hasil Pengujian

#### 1. Tampilan Desktop (`1366px`, 3 kolom)
![Tampilan Desktop](screenshots/desktop.png)

#### 2. Tampilan Tablet (`768px`, 2 kolom)
![Tampilan Tablet](screenshots/tablet.png)

#### 3. Tampilan Mobile (`375px`, 1 kolom + hamburger menu)
![Tampilan Mobile](screenshots/mobile.png)

---

## 6. Panduan Singkat Saat Presentasi

1. **Struktur Semantik (`index.html`)**: Tunjukkan `<meta name="viewport">`, identitas + IPK `3.50`, serta 4 section utama (`#home`, `#about`, `#skills`, `#projects`).
2. **Mobile-First CSS (`css/style.css`)**: Jelaskan aturan dasar untuk Mobile 1 kolom, lalu tunjukkan **2 blok media query**: `@media (min-width: 768px)` untuk Tablet (2 kolom) dan `@media (min-width: 1024px)` untuk Desktop (3 kolom).
3. **Flexbox vs Grid**: Tunjukkan `.navbar` & `.tag-list` memakai **Flexbox**, sedangkan `.card-grid` & `.hero-grid` memakai **CSS Grid**.
4. **Demo Browser (DevTools F12)**: Ubah lebar layar dari `375px` (tunjukkan tombol hamburger & 1 kolom) → `768px` (navigasi horizontal & 2 kolom) → `1366px` (3 kolom), lalu klik salah satu gambar proyek untuk mendemokan modal pratinjau JavaScript.
