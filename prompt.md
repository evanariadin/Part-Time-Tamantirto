# Prompt Build: Part-Time Tamantirto (MVP Day 1)

Bangun aplikasi web job board sederhana bernama **Part-Time Tamantirto** — Kumpulan loker part-time di area Tamantirto, Kasihan, Bantul.

Arah desainnya adalah **Papan Pengumuman Digital / Koran Kampus Modern (Utilitarian Grid)**: tegas, datar, cepat dipindai satu jempol di HP, jujur, tanpa dekorasi marketing SaaS.

---

## 1. Tech Stack & Struktur Minimal
- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS (gunakan variabel CSS untuk warna/font agar kompatibel Tailwind v3 maupun v4)
- **Data**: Lokal statis `src/data/jobs.json` (tanpa database, auth, API route, atau state management tambahan)
- **Konfigurasi font**: `next/font/google`
- **Batasi struktur file tetap ramping** (jangan membuat komponen/utilitas yang tidak dipakai):
  - `src/app/layout.tsx` (metadata `lang="id"`, load font, background kertas)
  - `src/app/globals.css` (token warna dasar & utility tipis)
  - `src/app/page.tsx` (Server Component, render shell & kirim data ke JobBoard)
  - `src/components/JobBoard.tsx` (Client Component untuk filter & render daftar loker)
  - `src/lib/whatsapp.ts` (helper pembuat URL `wa.me` + `encodeURIComponent`)
  - `src/data/jobs.json` (6 data dummy)
  - `src/types/job.ts` (tipe TypeScript `Job` dan `ShiftType`)

## 2. Aturan Data (`src/data/jobs.json`)
Buat tepat **6 data dummy realistis** di sekitar Tamantirto (Jl. Brawijaya, Ring Road Selatan, Geblagan, Ngebel, sekitar UMY/UAA). Setiap item wajib mengikuti skema:

```ts
export type ShiftType =
  | "Weekday Sore/Malam"
  | "Weekend Only"
  | "Fleksibel Kuliah";

export interface Job {
  id: string;
  nama_usaha: string;
  posisi: string;
  lokasi_patokan: string;
  tipe_shift: ShiftType;
  jam_kerja: string;
  kisaran_gaji: string;
  syarat_utama: string;
  nomor_wa: string; // format 08xxx
}
```

**Aturan isi dummy:**
- Pastikan distribusi `tipe_shift` merata (2 item untuk masing-masing dari 3 kategori) agar semua filter menampilkan hasil.
- Gunakan nama usaha membumi ala usaha mahasiswa/UMKM Jogja (contoh jenis usaha: kedai kopi kecil, warung makan/ayam geprek, jasa print & jilid, laundry kiloan, admin olshop rumahan, barbershop/toko roti lokal). **Dilarang** memakai nama startup fiktif ala luar (seperti *Acme*, *Nexus*, *Quantum*, *Aura Cafe*).
- `lokasi_patokan` ringkas dan nyata (misal: *"Geblagan, 5 menit dari UMY"*, *"Jl. Brawijaya, dekat gerbang UAA"*, *"Ngebel, belakang asrama"*, *"Ring Road Selatan, barat simpang Tamantirto"*).
- `kisaran_gaji` realistis untuk part-time mahasiswa Bantul/Jogja (sekitar `Rp10.000–Rp18.000/jam` atau `Rp650.000–Rp1.400.000/bulan`, boleh tambah catatan singkat seperti *"plus makan 1x"* jika masuk akal).
- `syarat_utama` maksimal 1 kalimat padat dan praktis (misal: *"Punya motor, bisa jaga kasir malam"*).
- `nomor_wa` wajib nomor dummy jelas seperti `6281200000001` sampai `6281200000006`.

## 3. Fitur Wajib (Hanya 1 Halaman Utama)

### A. Header Ringkas (Bukan Hero Marketing)
- Langsung tampil di bagian paling atas halaman tanpa banner raksasa atau ilustrasi dekoratif.
- Kiri: Nama brand **`Part-Time Tamantirto`** (h1 tegas) + subjudul satu baris: `"Kumpulan loker part-time untuk mahasiswa area Tamantirto, Kasihan"`
- Kanan (di desktop sejajar; di mobile di bawah subjudul atau kompak di kanan atas): tombol/tautan **`Pasang Loker Gratis`** (`href="#pasang-loker"` dulu, beri komentar `// TODO: ganti dengan link Google Form / WA Admin`).
- Batas bawah header: garis solid `1px`.

### B. Bar Filter Cepat (`sticky top-0`)
- Latar solid sama dengan warna kertas halaman (`z-20`, **tanpa** `backdrop-blur`), batas bawah `1px`.
- 4 tombol filter sejajar (di mobile bisa `overflow-x-auto whitespace-nowrap` tanpa scrollbar mencolok agar nyaman digeser jempol):
  - Label UI **`Semua`** → tampilkan semua data
  - Label UI **`Shift Sore/Malam`** → filter `tipe_shift === "Weekday Sore/Malam"`
  - Label UI **`Weekend Only`** → filter `tipe_shift === "Weekend Only"`
  - Label UI **`Fleksibel Kuliah`** → filter `tipe_shift === "Fleksibel Kuliah"`
- Tampilkan indikator jumlah hasil dalam font monospace `tabular-nums`, misal: `6 loker` atau `2 dari 6 loker`.
- Beri *empty state* bersih + tombol `"Tampilkan semua"` jika suatu saat hasil filter 0.

### C. Daftar Loker (Tanpa Kartu Berlebihan)
Jangan menumpuk kartu melayang dengan bayangan tebal. Gunakan **daftar berbatas garis tipis (`1px`)**:
- **Mobile (`< md`)**: 1 kolom penuh berbaris vertikal (`divide-y` garis `1px`), padding lapang (`py-5 px-4`), tanpa kotak-di-dalam-kotak.
- **Desktop (`>= md`)**: kontainer terpusat (`max-w-4xl` atau `max-w-5xl`), susunan **grid 2 kolom dengan garis batas `1px` tajam rapat** (model tabel buletin / *hairline grid*, `gap-px` dengan background warna garis), tanpa *shadow* dan tanpa celah kosong mengambang.

**Urutan baca di tiap item loker (prioritas pemindaian mahasiswa dalam 2 detik):**
1. **Baris Meta (font mono, kecil, kontras tetap aman)**: tag datar `tipe_shift` (batas `1px`, tanpa warna pelangi) + `lokasi_patokan`.
2. **Judul Utama**: **`posisi`** (tebal & paling menonjol) + `nama_usaha` tepat di bawahnya atau dipisah titik tengah (`·`).
3. **Baris Info Kunci (`tabular-nums`)**: pasangan label-nilai sejajar/grid 2 kolom kecil untuk **Gaji** (`kisaran_gaji`) dan **Jam** (`jam_kerja`).
4. **Syarat**: `syarat_utama` (teks normal, 1 kalimat singkat).
5. **Baris Aksi (wajib tepat di bagian bawah, sejajar rata bawah di desktop memakai `flex flex-col` + `mt-auto`)**:
   - Tombol 1 (primer, solid): **`Lamar via WA`**
     - Membuka `https://wa.me/{nomor_wa}?text={encoded}` (`target="_blank" rel="noopener noreferrer"`).
     - Template teks sebelum `encodeURIComponent`:
       `Halo Kak, saya lihat loker part-time {posisi} di {nama_usaha} dari Part-Time Tamantirto. Apakah masih buka? Saya mahasiswa yang tertarik melamar.`
   - Tombol 2 (sekunder, garis `1px` transparan): **`Bagikan ke Grup WA`** (di mobile boleh disingkat **`Bagikan WA`** jika sempit, pastikan `aria-label="Bagikan ke Grup WA"` tetap lengkap).
     - Gunakan konstanta `SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://parttimetamantirto.id"` di `src/lib/whatsapp.ts` (hindari membaca `window.location` langsung saat render agar bebas *hydration mismatch*).
     - Template teks sebelum `encodeURIComponent`:
       `Info loker part-time Tamantirto: {posisi} di {nama_usaha} ({tipe_shift}, {kisaran_gaji}). Cek info lengkapnya di {SITE_URL}!`

### D. Bagian Bawah & Footer Ringkas
- Satu blok ajakan tipis di bawah daftar (rata garis, tanpa gradien/ikon roket): teks satu kalimat `"Punya usaha di area Tamantirto dan butuh bantuan mahasiswa?"` + tombol **`Pasang Loker Gratis`** (`href="#pasang-loker"`, `// TODO`).
- Footer 1 baris sederhana di bawah garis `1px`: `Part-Time Tamantirto · Data MVP sementara (dummy)` + catatan singkat `Selalu verifikasi info sebelum wawancara`.

---

## 4. Sistem Desain Anti-AI-Slop

### Palet Warna (Terkunci)
- **Canvas / Latar halaman**: `#F5F4EF` (putih kertas hangat, nyaman di mata, bukan `#FFFFFF` menyilaukan atau mode gelap ungu)
- **Permukaan item saat hover (desktop)**: `#ECEAE2` (geseran halus datar, bukan glow/shadow)
- **Tinta utama**: `#18181B` (hitam arang, kontras tinggi)
- **Teks sekunder & label**: `#52525B` (tetap lolos kontras WCAG AA di atas `#F5F4EF`)
- **Garis pembatas**: `#18181B` (garis utama header/filter) dan `#C7C4BA` (garis antar item/detail)
- **Aksen aksi tunggal (WhatsApp)**: `#166534` (hijau hutan solid, hover `#14532D`, teks `#F5F4EF`)
- **Status filter aktif**: latar `#18181B`, teks `#F5F4EF` (inversi monokrom tegas)

### Tipografi (`next/font/google`)
- **Font utama (judul & isi)**: `IBM Plex Sans` (weight `400`, `500`, `600`, `700`) — tegas, teknis-humanis, mudah dibaca di layar kecil.
- **Font pendukung (gaji, jam kerja, tag shift, counter)**: `IBM Plex Mono` (weight `400`, `500`, `600`) dengan kelas `tabular-nums`.
- **Jangan gunakan** font bawaan *Inter*, *Geist*, atau *Roboto*.

### Bentuk, Border & Interaksi
- **Corner radius**: **`0px` (`rounded-none`)** untuk semua kontainer, kartu, input, badge, dan filter. Maksimal **`2px` (`rounded-[2px]`)** hanya jika ingin sedikit melembutkan sudut tombol aksi — **lebih baik `0px` konsisten di semua elemen**.
- **Shadow**: **`shadow-none`** di seluruh aplikasi. Kedalaman hanya dibentuk oleh ketebalan/warna garis `1px` dan kontras warna solid.
- **Ergonomi satu jempol (mobile-first)**:
  - Tinggi minimum semua tombol dan tab filter `44px` (`min-h-[44px]`).
  - Jarak antar dua tombol WA minimal `8px` (`gap-2`) agar tidak salah pencet.
  - Tidak ada horizontal overflow pada seluruh halaman di lebar layar `360px`.
  - Focus state aksesibel untuk keyboard (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]`).
- **Transisi**: hanya `transition-colors duration-150` pada tombol dan filter.

## 5. Daftar Larangan Keras (Anti-AI-Slop Blacklist)
Jika salah satu hal di bawah muncul, desain dianggap **gagal**:
- Gradien apa pun (apalagi ungu/indigo/biru-ke-pink), warna neon, atau *radial glow*.
- *Glassmorphism*, `backdrop-blur`, `shadow-*`, atau efek *glow* di tepi elemen.
- Animasi pamer: *fade-in* saat scroll, kartu melayang/membesar saat *hover* (`hover:-translate-y-*`, `hover:scale-*`), titik hijau berkedip (*pulsing dot*).
- *Pill badge* (`rounded-full`) di atas judul seperti *"Baru!"*, *"Live Now"*, *"AI-Powered"*, *"Terpercaya"*.
- Emoji atau ikon dekoratif berlebihan (✨, 🚀, ⚡, 🔥). Cukup tipografi bersih; jika butuh ikon, maksimal panah luar kecil / ikon share / ikon WA monoline `16px` tanpa kotak ikon berwarna.
- *Hero section* pemasaran, klaim angka palsu (*"10.000+ mahasiswa terbantu"*), testimoni fiktif, atau *footer* 4 kolom penuh link mati.
- Copywriting klise AI (*"Wujudkan mimpimu"*, *"Temukan peluang terbaik tanpa ribet"*, *"Bukan sekadar job board, ini adalah..."*, atau obral tanda `—`).

## 6. Kriteria Selesai (Verifikasi Mandiri)
Sebelum mengakhiri respons, pastikan semua poin ini terpenuhi:
1. Build TypeScript dan `npm run build` berjalan bersih tanpa error.
2. Ke-4 filter (`Semua`, `Shift Sore/Malam`, `Weekend Only`, `Fleksibel Kuliah`) bekerja akurat sesuai nilai `tipe_shift` dan counter ikut berubah.
3. Kedua tombol WA di setiap item menghasilkan link `wa.me` valid yang teksnya sudah di-`encodeURIComponent` dengan benar tanpa spasi/karakter rusak.
4. Tidak ada *hydration mismatch* dan tidak ada overflow horizontal di viewport `360px` maupun `1280px`.
5. Tidak ada *rounded pill*, *drop shadow*, gradien, atau warna di luar palet terkunci.
6. Nama brand tertulis benar: **`Part-Time Tamantirto`**.