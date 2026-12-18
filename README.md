# ELnext

**Modern Personal Portfolio Website — Next.js, React & TypeScript**

ELnext adalah proyek pengembangan personal portfolio website yang dibuat untuk menampilkan identitas, profil, kemampuan teknologi, karya, serta informasi kontak secara modern dan interaktif.

Proyek ini dikembangkan menggunakan Next.js dengan App Router, React, TypeScript, dan Tailwind CSS. ELnext menggabungkan desain antarmuka modern, animasi interaktif, visualisasi 3D, serta berbagai komponen UI khusus untuk menghadirkan pengalaman menjelajah portfolio yang lebih menarik.

Website ini merupakan representasi digital dari **EL Zard** yang dikembangkan oleh Muhammad Labib.

---

## Gambaran Umum Proyek

ELnext dirancang sebagai personal portfolio yang berfungsi untuk memperkenalkan pengembang sekaligus menampilkan berbagai karya dan eksperimen teknologi.

Website ini memiliki beberapa bagian utama:

- **Home** — Halaman pembuka yang memperkenalkan identitas dan fokus pengembangan.
- **Technology** — Menampilkan teknologi yang digunakan melalui animasi horizontal.
- **About** — Informasi mengenai profil dan latar belakang pengembang.
- **Projects** — Menampilkan kumpulan proyek dan karya digital.
- **Contact** — Menyediakan informasi dan tautan untuk menghubungi pengembang.
- **Footer** — Informasi identitas dan tautan media sosial.

ELnext dikembangkan menggunakan pendekatan component-based architecture sehingga setiap bagian website memiliki komponen tersendiri yang dapat dikelola dan dikembangkan secara terpisah.

---

## Fitur Utama

### 1. Interactive Home Section

Halaman utama menjadi bagian pertama yang memperkenalkan identitas pengembang.

Fitur yang tersedia:

- Tampilan hero section modern.
- Animasi pergantian teks menggunakan Layout Text Flip.
- Visualisasi GridScan interaktif.
- Terminal simulasi perintah pengembangan.
- Navigasi menuju bagian Projects dan About.
- Efek visual dan pencahayaan menggunakan CSS.

### 2. Technology Showcase

Bagian teknologi digunakan untuk menampilkan berbagai teknologi yang digunakan dalam pengembangan proyek.

Fitur:

- Animasi pergerakan teknologi secara horizontal.
- Dua baris animasi dengan arah berbeda.
- Efek responsif terhadap aktivitas scroll.
- Logo teknologi yang dimuat melalui Simple Icons CDN.

Data teknologi dikelola melalui modul data portfolio.

### 3. About Section

Bagian ini memperkenalkan latar belakang dan informasi mengenai pengembang.

Fitur:

- Informasi profil pengembang.
- Deskripsi latar belakang pendidikan dan ketertarikan teknologi.
- Visualisasi Macbook Scroll.
- Tampilan ilustrasi menggunakan aset gambar.

### 4. Projects Showcase

Bagian Projects digunakan untuk menampilkan berbagai proyek, eksperimen, dan karya digital.

Fitur:

- Layout Bento Grid.
- Kartu proyek dengan tampilan Glass UI.
- Informasi judul dan deskripsi proyek.
- Nomor identifikasi proyek.
- Label status proyek.
- Efek hover interaktif.
- Crosshair interaktif pada area proyek.

Data proyek dikelola secara terpisah sehingga informasi setiap proyek dapat diperbarui melalui modul data.

### 5. Interactive Contact Section

Bagian Contact menyediakan informasi dan tautan komunikasi pengembang.

Fitur:

- Daftar tautan kontak.
- Ikon untuk setiap metode komunikasi.
- Efek hover pada elemen kontak.
- Tampilan Glass UI.
- Visualisasi interaktif Lanyard berbasis komponen 3D.

### 6. Dynamic Navigation

Website memiliki navigasi yang mendukung perpindahan antarbagian.

Fitur:

- Navigasi desktop.
- Menu mobile.
- Indikator bagian yang sedang aktif.
- Deteksi posisi scroll menggunakan Intersection Observer.
- Smooth scrolling.
- Perubahan tampilan navigasi ketika halaman digulir.
- Dukungan tombol Escape untuk menutup menu mobile.

### 7. Page Loading Animation

ELnext dilengkapi dengan komponen PageLoader yang ditampilkan ketika halaman sedang dimuat.

Fitur:

- Tampilan loading fullscreen.
- Logo website.
- Animasi loading.
- Progress bar animasi.
- Transisi ketika loading selesai.
- Fallback untuk mencegah loading tampil tanpa batas waktu.

Komponen loading dikelola secara terpisah melalui `components/PageLoader.tsx`.

### 8. Responsive Design

Website dirancang agar dapat digunakan pada berbagai ukuran layar.

Penyesuaian tampilan mencakup:

- Desktop.
- Laptop.
- Tablet.
- Smartphone.

---

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Next.js 16.5.1 | Framework aplikasi React |
| React 19.3.1 | Library antarmuka pengguna |
| TypeScript 5 | Sistem pengetikan JavaScript |
| Tailwind CSS 4 | Styling dan layout |
| GSAP 3 | Animasi |
| Motion 12 | Animasi antarmuka |
| Three.js 0.187 | Visualisasi dan grafis 3D |
| React Three.js ecosystem | Dukungan tipe dan integrasi grafis 3D |
| shadcn | Ekosistem komponen UI |
| Base UI | Komponen antarmuka |
| Font Awesome | Ikon |
| Tabler Icons | Ikon antarmuka |
| Hugeicons | Ikon |
| Radix Icons | Ikon antarmuka |
| Geist | Tipografi website |
| Simple Icons CDN | Logo teknologi |

Versi dependensi mengikuti konfigurasi yang tercatat dalam `package.json` dan `package-lock.json`.

---

## Persyaratan Sistem

Sebelum menjalankan ELnext, pastikan perangkat telah memiliki:

| Persyaratan | Keterangan |
|---|---|
| Node.js | Versi yang kompatibel dengan Next.js 16 |
| npm | Package manager Node.js |
| Git | Untuk mengambil repository |
| Web Browser | Browser modern |
| Koneksi Internet | Untuk instalasi dependensi dan resource eksternal |

Editor yang dapat digunakan:

- Visual Studio Code.
- WebStorm.
- Editor lain yang mendukung TypeScript dan React.

---

## Struktur Proyek

Repository menggunakan struktur Next.js App Router dengan pendekatan modular.

```text
elnext/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── portfolio/
│   │   ├── Header.tsx
│   │   ├── Beranda.tsx
│   │   ├── Teknologi.tsx
│   │   ├── Tentang.tsx
│   │   ├── Proyek.tsx
│   │   ├── Kontak.tsx
│   │   ├── Footer.tsx
│   │   ├── icons.tsx
│   │   ├── shared.tsx
│   │   └── data
│   │
│   ├── ui/
│   │   ├── Glass
│   │   ├── Bento Grid
│   │   ├── Terminal
│   │   ├── Macbook Scroll
│   │   ├── Layout Text Flip
│   │   └── Scroll Based Velocity
│   │
│   ├── PageLoader.tsx
│   ├── GridScan.tsx
│   ├── Crosshair.tsx
│   └── Lanyard.tsx
│
├── lib/
│
├── public/
│   ├── logo.png
│   └── github.png
│
├── .gitignore
├── AGENTS.md
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

*Catatan: Struktur di atas merupakan gambaran direktori dan komponen utama, bukan daftar lengkap seluruh file di dalam repository.*

### Penjelasan Direktori dan File

#### `app/`

Merupakan direktori utama Next.js App Router.

**`app/page.tsx`**

Berfungsi sebagai halaman utama website dan menggabungkan seluruh bagian portfolio.

**`app/layout.tsx`**

Berfungsi sebagai root layout aplikasi.

File ini mengatur:

- Metadata website.
- Font Geist dan Geist Mono.
- Global CSS.
- PageLoader.
- Struktur HTML dan body.

**`app/globals.css`**

Berisi konfigurasi styling global, integrasi Tailwind CSS, tema UI, serta animasi CSS.

#### `components/`

Berisi komponen antarmuka yang digunakan dalam aplikasi.

**`components/portfolio/`**

Berisi komponen utama portfolio seperti Header, Beranda, Teknologi, Tentang, Proyek, Kontak, dan Footer.

**`components/ui/`**

Berisi komponen UI khusus yang digunakan untuk membangun tampilan dan interaksi website.

**`components/PageLoader.tsx`**

Menangani tampilan loading ketika website dibuka.

**`components/GridScan.tsx`**

Menyediakan visualisasi grid dan efek pemindaian interaktif pada bagian beranda.

**`components/Crosshair.tsx`**

Menyediakan efek crosshair interaktif pada bagian proyek.

**`components/Lanyard.tsx`**

Menyediakan komponen visualisasi Lanyard pada bagian kontak.

#### `lib/`

Direktori untuk kebutuhan utilitas dan logika pendukung aplikasi.

#### `public/`

Digunakan untuk menyimpan aset statis yang dapat diakses secara publik, seperti logo dan gambar.

#### `package.json`

Menyimpan informasi proyek, script perintah, serta dependensi yang digunakan.

#### `package-lock.json`

Menyimpan versi pasti dependensi agar proses instalasi lebih konsisten.

#### `next.config.ts`

Berisi konfigurasi Next.js, termasuk pengaturan cache components, partial prefetching, dan integrasi Turbopack dengan Tailwind CSS.

#### `tsconfig.json`

Berisi konfigurasi TypeScript, termasuk strict mode, JSX, dan alias import `@/*`.

---

## Arsitektur Aplikasi

ELnext menggunakan pendekatan component-based architecture dengan Next.js App Router.

Alur utama rendering aplikasi:

```mermaid
flowchart TD
    A["Pengunjung Membuka Website"] --> B["Next.js App Router"]
    B --> C["Root Layout"]
    C --> D["PageLoader"]
    C --> E["app/page.tsx"]
    E --> F["Header"]
    E --> G["Beranda"]
    E --> H["Tentang"]
    E --> I["Teknologi"]
    E --> J["Proyek"]
    E --> K["Kontak"]
    E --> L["Footer"]
    G --> M["UI Components"]
    H --> M
    I --> M
    J --> M
    K --> M
    M --> N["Halaman Portfolio"]
```

### Siklus Rendering

1. Pengunjung mengakses website melalui browser.
2. Next.js menerima request.
3. Root Layout menyiapkan struktur halaman.
4. PageLoader ditampilkan selama proses pemuatan halaman.
5. App Router merender halaman utama.
6. Komponen portfolio dimuat sesuai struktur aplikasi.
7. React menangani interaksi pada komponen client.
8. Website ditampilkan kepada pengunjung.

---

## Panduan Instalasi

Bagian ini menjelaskan cara mengambil repository dan menjalankan ELnext pada lingkungan pengembangan lokal.

### 1. Clone Repository

Jalankan perintah:

```bash
git clone https://github.com/BIBzzDev/elnext.git
```

Masuk ke direktori proyek:

```bash
cd elnext
```

### 2. Instal Dependensi

Jalankan:

```bash
npm install
```

Perintah ini akan menginstal seluruh dependensi yang tercatat dalam `package.json`.

### 3. Menjalankan Development Server

Jalankan:

```bash
npm run dev
```

Setelah server berhasil dijalankan, buka browser dan akses:

```text
http://localhost:3000
```

Website ELnext sekarang dapat diakses melalui browser.

---

## Menjalankan Proyek di Windows

ELnext dapat dikembangkan menggunakan Windows melalui CMD atau PowerShell.

### 1. Pastikan Node.js Terinstal

Periksa versi Node.js:

```bash
node -v
```

Periksa versi npm:

```bash
npm -v
```

### 2. Masuk ke Direktori Proyek

```bash
cd elnext
```

### 3. Instal Dependensi

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

### 5. Buka Website

Akses melalui:

```text
http://localhost:3000
```

Tidak diperlukan konfigurasi database untuk menjalankan aplikasi portfolio ini.

---

## Perintah Pengembangan

ELnext menyediakan beberapa script melalui npm.

| Perintah | Fungsi |
|---|---|
| `npm install` | Menginstal dependensi |
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production server |
| `npm run lint` | Menjalankan ESLint |
| `npm run lint:fix` | Memperbaiki masalah lint yang dapat diperbaiki otomatis |

### Production Build

Untuk membuat build production, jalankan:

```bash
npm run build
```

Setelah proses build selesai, jalankan:

```bash
npm run start
```

Secara default, website dapat diakses melalui:

```text
http://localhost:3000
```

---

## Konfigurasi Aplikasi

### Metadata Website

Metadata website dikelola melalui `app/layout.tsx`.

Konfigurasi saat ini:

- Title: EL Zard
- Description: Personal portfolio of EL Zard.
- Language: Indonesian (`id`).
- Font: Geist dan Geist Mono.

### Styling

Pengaturan tampilan global menggunakan Tailwind CSS 4.

File utama:

```text
app/globals.css
```

### Pengaturan Next.js

Konfigurasi aplikasi berada di:

```text
next.config.ts
```

Konfigurasi tersebut mencakup:

- Cache Components.
- Partial Prefetching.
- Integrasi Tailwind CSS dengan Turbopack.

---

## Catatan Pengembangan

Beberapa hal yang perlu diperhatikan ketika mengembangkan atau memodifikasi ELnext:

### 1. Data Portfolio

Data teknologi, proyek, dan kontak dikelola melalui modul data portfolio.

Perubahan informasi sebaiknya dilakukan pada sumber data tersebut agar struktur komponen tetap terorganisasi.

### 2. Aset Website

Aset gambar yang digunakan oleh website disimpan di dalam direktori:

```text
public/
```

Pastikan seluruh aset yang dipanggil melalui komponen tersedia pada lokasi yang sesuai.

### 3. Resource Eksternal

Beberapa resource website menggunakan layanan eksternal, termasuk Simple Icons CDN dan font dari Google Fonts.

Koneksi internet mungkin diperlukan agar resource tersebut dapat dimuat dengan benar.

### 4. Komponen Interaktif

Beberapa komponen menggunakan React Client Components karena membutuhkan state, event handler, browser API, atau interaksi pengguna.

Pastikan penggunaan directive `"use client"` tetap sesuai kebutuhan komponen.

### 5. Visualisasi 3D

Komponen yang menggunakan Three.js dan visualisasi interaktif membutuhkan perhatian terhadap performa, terutama pada perangkat dengan spesifikasi terbatas.

### 6. PageLoader

Komponen PageLoader memiliki mekanisme fallback untuk mengakhiri tampilan loading apabila event pemuatan halaman tidak segera terpanggil.

---

## Pengujian dan Pemeriksaan Kode

Untuk memeriksa kualitas kode, jalankan:

```bash
npm run lint
```

Untuk melakukan production build:

```bash
npm run build
```

Kedua perintah tersebut dapat membantu mendeteksi masalah pada kode dan memastikan aplikasi dapat diproses oleh Next.js.

---

## Pengembangan Selanjutnya

Beberapa pengembangan yang dapat dipertimbangkan untuk versi berikutnya:

- Peningkatan performa animasi dan visualisasi 3D.
- Optimalisasi SEO dan metadata.
- Peningkatan aksesibilitas website.
- Optimasi loading aset dan gambar.
- Pengembangan halaman detail proyek.
- Peningkatan pengalaman pengguna pada perangkat mobile.
- Penambahan fitur pengelolaan konten portfolio.
- Pengembangan sistem analytics pengunjung.

Seluruh poin tersebut merupakan potensi pengembangan dan bukan klaim bahwa fitur tersebut telah tersedia saat ini.

---

## Repository

**GitHub Repository:**

https://github.com/BIBzzDev/elnext

Clone Repository:

```bash
git clone https://github.com/BIBzzDev/elnext.git
```

---

## Pengembang

**Muhammad Labib — BIBzzDev**

GitHub: https://github.com/BIBzzDev

Project: ELnext

Personal Portfolio: EL Zard

---

*Built with Next.js, React, TypeScript, and creativity.*
