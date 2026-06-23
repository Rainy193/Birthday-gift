# 📄 Product Requirements Document (PRD)

## Tasya Journey — A Birthday Adventure for Tasya ❤️

> *"A small journey made for the person who made my world brighter."*

---

## 1. Document Control

| Field | Detail |
|---|---|
| Nama Produk | Tasya Journey |
| Tipe Produk | Interactive personal web experience (single-recipient) |
| Pemilik Produk (Owner) | Kamu (creator/developer) |
| Penerima/Target User Utama | Tasya |
| Versi Dokumen | 1.0 |
| Tanggal Dibuat | 19 Juni 2026 |
| Status | Draft — menunggu finalisasi konten & tanggal rilis |
| Sumber | Creative brief awal (lihat Lampiran A) |
| Target Rilis | **[ISI: tanggal ulang tahun Tasya]** — perlu dikonfirmasi agar timeline H-X bisa dihitung |

---

## 2. Ringkasan Eksekutif

"Tasya Journey" adalah sebuah website interaktif satu-pemakai (single-use, single-recipient) yang dirancang sebagai hadiah ulang tahun digital untuk Tasya. Produk ini bukan website statis biasa, melainkan sebuah **pengalaman naratif terstruktur** (storytelling experience) yang memadukan elemen game ringan, scrapbook digital, dan surprise emosional, dengan durasi eksplorasi 10–15 menit.

Berbeda dari template ucapan ulang tahun pada umumnya, produk ini didesain dengan standar visual modern (gaya Apple-esque, storybook, scrapbook, soft romantic) dan dibangun di atas tech stack web modern (HTML5, Tailwind CSS, GSAP, Lenis, tsParticles) agar terasa premium, halus, dan personal — bukan generik.

Inti dari produk ini adalah **kurva emosi yang dirancang secara sengaja**: Curious → Happy → Nostalgic → Emotional → Loved → Birthday Surprise, dicapai melalui 13 "scene" berurutan yang masing-masing punya tujuan naratif dan teknis sendiri.

---

## 3. Latar Belakang & Konteks

Hadiah ulang tahun konvensional (kado fisik, ucapan teks/WA, kue) bersifat sesaat dan kurang personal secara naratif. Pendekatan yang diinginkan di sini adalah membangun **memory capsule digital** yang:

- Bisa di-replay kembali kapan saja (tidak hilang setelah momen lewat seperti tiup lilin).
- Menggabungkan foto, cerita, audio, dan video dalam satu alur cerita yang runtut.
- Memberi pengalaman "menemukan" (discovery) lewat interaksi — bukan sekadar membaca pasif.
- Mencerminkan effort dan detail personal sehingga terasa lebih berarti dibanding ucapan generik.

Risiko utama dari pendekatan ini adalah **kompleksitas teknis dan kebutuhan konten yang besar** (puluhan foto, beberapa file audio/video, puluhan cerita pendek) dalam waktu terbatas sebelum hari-H. PRD ini dibuat untuk memastikan scope, prioritas, dan kebutuhan konten jelas dari awal agar proyek **selesai tepat waktu dan tidak over-engineering**.

---

## 4. Tujuan Produk (Goals)

### 4.1 Tujuan Utama
1. Menciptakan pengalaman ulang tahun digital yang terasa personal, bukan template.
2. Membawa Tasya melalui kurva emosi yang sudah ditentukan (lihat Bagian 6) dalam waktu 10–15 menit.
3. Mengarsipkan momen, alasan, dan apresiasi terhadap Tasya dalam format yang bisa disimpan/diputar ulang.
4. Diakhiri dengan momen surprise (Final Gift + Birthday Celebration) sebagai puncak emosional.

### 4.2 Success Metrics (Cara Mengukur Keberhasilan)

| Metode | Target |
|---|---|
| **Completion rate** | Tasya menyelesaikan seluruh flow dari Scene 0 sampai Epilogue tanpa stuck akibat bug/error |
| **Engagement gate** | Seluruh 5 gift di Gift Room berhasil dibuka sebelum Final Door ter-unlock (validasi logic gating) |
| **Performance** | First load < 5 detik pada koneksi 4G biasa; tidak ada freeze/lag pada transisi scene |
| **Device compatibility** | Berjalan mulus di device yang akan dipakai Tasya (perlu dikonfirmasi: iOS Safari / Android Chrome) |
| **Emotional response** (kualitatif) | Reaksi positif Tasya saat sesi pertama dibuka — diukur secara observasional, bukan data analitik |
| **Zero critical bug pada hari-H** | Tidak ada broken asset (foto 404, audio gagal play, video gagal load) saat pertama kali dibuka |

---

## 5. Target Pengguna & Persona

| Persona | Deskripsi | Kebutuhan |
|---|---|---|
| **Primary User — Tasya** | Penerima utama, membuka link sekali (atau beberapa kali) terutama di hari ulang tahunnya. Kemungkinan besar membuka dari mobile (link dikirim via chat). | Pengalaman mulus, tidak butuh instruksi teknis, audio/visual yang smooth, tidak ada friksi (loading lambat, tombol tidak responsif). |
| **Secondary User — Creator (kamu)** | Builder & content curator. Akan melakukan testing penuh sebelum hari-H. | Kemudahan update konten (foto/cerita) tanpa coding ulang — idealnya via file JSON terpisah (`memories.json`, `reasons.json`). |
| **Tertiary (opsional) — Orang dekat lain** | Jika link dibagikan ke teman/keluarga dekat untuk melihat juga. | **Perlu keputusan:** apakah ini diizinkan atau harus dijaga privat hanya untuk Tasya (lihat Bagian 11.5 Privacy). |

---

## 6. Experience Goals — Emotional Journey

Kurva emosi adalah elemen paling kritikal dari produk ini; semua keputusan desain dan urutan scene harus tunduk pada kurva ini.

```
Curious  →  Happy  →  Nostalgic  →  Emotional  →  Loved  →  BIRTHDAY SURPRISE
(Scene 0-1) (Scene 2-3) (Scene 4-5)  (Scene 6)   (Scene 7-8)   (Scene 9-12)
```

| Tahap Emosi | Scene Terkait | Mekanisme Pencapaian |
|---|---|---|
| Curious | 0 (Loading), 1 (Opening) | Misteri di awal, typewriter text, ajakan "Begin Journey" |
| Happy | 2 (The Beginning), 3 (The Adventures) | Nostalgia ringan lewat timeline & map momen-momen bahagia |
| Nostalgic | 4 (Secrets), 5 (Museum) | Detail-detail kecil & kategori sifat personal Tasya |
| Emotional | 6 (Why You Matter) | Counter animasi & apresiasi eksplisit |
| Loved | 7 (Gift Room), 8 (Final Door) | Hadiah berlapis + anticipation building sebelum reveal |
| Birthday Surprise | 9–12 | Klimaks: confetti, ucapan, surat, video, epilogue |

**Constraint durasi:** total experience harus tetap di rentang 10–15 menit. Setiap scene perlu dibatasi panjangnya (jumlah card, jumlah secret note, panjang surat) agar tidak melebihi target durasi dan membuat Tasya bosan/skip.

---

## 7. Lingkup Proyek (Scope)

### 7.1 In-Scope (MVP — wajib ada untuk hari-H)
- Scene 0–12 secara penuh, sesuai urutan pada Bagian 9.
- Easter eggs: Hidden Stars, Secret Gallery (logo click 5x), Birthday Cake (blow candle).
- Background music yang berubah di titik-titik tertentu (opening vs final).
- Responsive design (mobile-first, karena kemungkinan besar dibuka dari HP).
- Deployment ke Cloudflare Pages dengan akses privat (tidak publicly discoverable).

### 7.2 Out-of-Scope (untuk versi ini)
- Multi-bahasa (UI hanya Bahasa Indonesia).
- Akun/login system, kecuali simple password gate (lihat 11.5).
- Analytics pihak ketiga yang mengirim data ke luar (privacy-sensitive content).
- Versi yang bisa diedit/dipakai ulang untuk orang lain (bukan produk generik/template untuk publik — at least belum, bisa jadi fase 2).
- Native mobile app — ini tetap web experience.

### 7.3 Asumsi
- Tasya akan membuka link via browser modern (Chrome/Safari versi 2 tahun terakhir).
- Semua aset (foto, audio, video, teks cerita) bisa dikumpulkan **sebelum** development dimulai, atau setidaknya sebelum testing akhir.
- Koneksi internet Tasya saat membuka link cukup stabil (minimal koneksi 4G).
- Link hanya dibuka di 1 sesi utama (replay tidak perlu menyimpan progres — setiap refresh mulai dari awal, kecuali diputuskan lain di Open Questions).

---

## 8. Design Requirements

### 8.1 Arah Visual

| Harus Ada (Do) | Harus Dihindari (Don't) |
|---|---|
| Storybook feel | ❌ Pink berlebihan |
| Scrapbook/handmade texture | ❌ Tone "love-love" yang lebay/cheesy |
| Modern, clean ala Apple website | ❌ Template ulang tahun pasaran/generic |
| Soft romantic, calm, elegan | ❌ Animasi berlebihan yang mengganggu pembacaan |

### 8.2 Color Palette

| Token | Hex | Fungsi |
|---|---|---|
| `--bg-primary` | `#FFF8F5` | Background utama |
| `--bg-secondary` | `#FAF4F1` | Background section/card |
| `--accent-pink` | `#F5D7D7` | Aksen lembut |
| `--accent-rose` | `#D8A7A7` | Aksen sekunder, hover state |
| `--text-primary` | `#2D2D2D` | Teks utama |
| `--text-secondary` | `#6B6B6B` | Teks sekunder/caption |
| `--gold` | `#E9C46A` | Highlight, elemen premium (button, glow, bintang) |

> **Catatan aksesibilitas:** kombinasi `--text-secondary` (#6B6B6B) di atas `--bg-primary` (#FFF8F5) perlu dicek rasio kontras (idealnya ≥ 4.5:1 untuk body text) — lakukan quick contrast check sebelum final.

### 8.3 Typography

| Peran | Font | Catatan |
|---|---|---|
| Heading | Dancing Script | Dipakai untuk judul scene besar, bukan body text panjang (readability) |
| Body | Poppins | Teks cerita, deskripsi, UI label |
| Quote/Surat | Playfair Display | Untuk kutipan & surat ulang tahun di Scene 10 |

### 8.4 Responsive & Device Priority

| Priority | Device/Browser |
|---|---|
| P0 (Wajib mulus) | Mobile — iOS Safari & Android Chrome (asumsi link dibuka dari chat/WA) |
| P1 | Desktop Chrome/Edge/Firefox terbaru |
| P2 (nice-to-have) | Tablet/iPad |

Layout, ukuran font, dan touch target (tombol minimal 44x44px) harus dioptimalkan untuk mobile-first, dengan breakpoint desktop sebagai enhancement (bukan sebaliknya).

---

## 9. Technical Requirements

### 9.1 Tech Stack & Justifikasi

| Layer | Tools | Justifikasi |
|---|---|---|
| Markup/Style | HTML5, Tailwind CSS | Cepat untuk styling konsisten dengan design token di atas |
| Logic | Vanilla JavaScript | Tidak perlu framework berat untuk single-page experience |
| Scroll/Animasi | GSAP + ScrollTrigger, Lenis | Smooth scroll krusial untuk experience storytelling; GSAP untuk timeline animasi kompleks (typewriter, card slide-in, counter) |
| Efek Visual | tsParticles | Bintang (Scene 1), confetti (Scene 9), floating particles (Scene 4) |
| Audio | HTML5 Audio API | BGM opening/final + voice note |
| Hosting | Cloudflare Pages | Gratis, cepat (edge network), custom domain opsional |

### 9.2 Folder Structure

```
journey-to-you/
├── index.html
├── assets/
│   ├── images/
│   │   ├── memories/
│   │   ├── museum/
│   │   └── gifts/
│   ├── audio/
│   │   ├── bgm-opening.mp3
│   │   ├── bgm-final.mp3
│   │   └── voice-note.mp3
│   └── video/
│       └── final-message.mp4
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── animation.js
│   ├── audio.js
│   ├── timeline.js
│   └── confetti.js
└── data/
    ├── memories.json
    └── reasons.json
```

> Catatan: pada brief asli, `images`, `audio`, `video` sejajar dengan `assets` — direkomendasikan disatukan di bawah `assets/` (seperti di atas) agar struktur lebih rapi, tapi ini hanya preferensi organisasi, tidak mengubah requirement fungsional.

### 9.3 Deployment & Hosting
- **Platform:** Cloudflare Pages (static hosting, free tier, fast global edge).
- **Domain:** custom domain opsional (jika tidak ada, gunakan subdomain `*.pages.dev` bawaan).
- **CI/CD:** auto-deploy dari Git repository (rekomendasi) agar update konten mudah tanpa upload manual berulang.

### 9.4 Privacy & Akses
Lihat detail di Bagian 11.5 — keputusan: random unguessable URL slug, dan/atau simple password gate di Scene 0/1.

---

## 10. Functional Requirements (Per Scene)

> Format setiap requirement: **Deskripsi → Trigger/Interaksi → Acceptance Criteria → Dependency Konten → Catatan Teknis/Edge Case**

### FR-00 — Loading Experience (Scene 0)
**Deskripsi:** Splash screen sebelum experience dimulai, durasi 3–5 detik, menampilkan progress bar dan rotating loading text.

**Trigger/Interaksi:** Otomatis saat halaman dibuka (page load).

**Acceptance Criteria:**
- [ ] Progress bar terisi dari 0–100% dalam 3–5 detik (atau menyesuaikan actual asset preload time, mana yang lebih lama).
- [ ] Teks loading berganti minimal 3x: "Loading Memories...", "Loading Happiness...", "Loading Surprises..."
- [ ] Setelah selesai, logo muncul dengan animasi fade/scale-in sebelum transisi ke Scene 1.
- [ ] Asset kritikal (font, CSS, gambar pertama) sudah ter-preload sebelum progress bar mencapai 100%, agar Scene 1 tidak nge-jank.

**Dependency Konten:** Logo/lettermark "Tasya Journey" (bisa berupa teks bertipografi, tidak harus image).

**Catatan Teknis:** Gunakan loading screen ini juga sebagai **preloader sungguhan** (bukan animasi palsu) — preload gambar besar Scene 1–3 di background selama loading bar berjalan, supaya transisi berikutnya mulus.

---

### FR-01 — Opening (Scene 1)
**Deskripsi:** Scene pembuka dengan langit malam berbintang (particle), musik mulai, dan typewriter text ajakan memulai journey.

**Trigger/Interaksi:** Tombol **"Begin Journey"** memulai Scene 2 + mengaktifkan audio (lihat Edge Case audio policy).

**Acceptance Criteria:**
- [ ] Background bintang bergerak halus (tsParticles), tidak mengganggu keterbacaan teks.
- [ ] Teks muncul dengan efek typewriter sesuai urutan di brief (4 baris/paragraf).
- [ ] BGM opening mulai play **tepat saat** user klik "Begin Journey" (bukan autoplay sebelum interaksi).
- [ ] Tombol "Begin Journey" hanya aktif/clickable setelah typewriter selesai (atau setelah delay tertentu — keputusan desain).

**Dependency Konten:** `bgm-opening.mp3`, copy teks opening (sudah ada di brief, bisa dipakai langsung atau di-custom lagi).

**Catatan Teknis (Edge Case — PENTING):** Browser modern (terutama mobile Safari/Chrome) **memblokir autoplay audio** tanpa user gesture. Klik "Begin Journey" harus dipakai sebagai gesture pertama untuk **unlock** Audio Context, bukan hanya untuk pindah scene.

---

### FR-02 — The Beginning (Scene 2)
**Deskripsi:** Timeline horizontal berisi milestone awal hubungan/pertemanan: Pertama Kenal, Pertama Chat, Pertama Ketemu, Pertama Foto.

**Trigger/Interaksi:** Scroll horizontal (atau scroll vertical yang di-translate ke horizontal via GSAP ScrollTrigger); setiap milestone card slide-in saat masuk viewport.

**Acceptance Criteria:**
- [ ] Minimal 4 milestone card ditampilkan sesuai brief, masing-masing berisi foto + tanggal + cerita pendek.
- [ ] Animasi slide-in terjadi sekali per card (tidak repeat berulang saat scroll bolak-balik, atau didesain agar tetap smooth jika repeat).
- [ ] Tanggal ditampilkan dalam format yang konsisten (misal: "12 Maret 2023").
- [ ] Cerita pendek dibatasi panjangnya (rekomendasi: maks 2–3 kalimat) demi menjaga pacing/durasi total.

**Dependency Konten:** 4 foto (1 per milestone), 4 tanggal, 4 cerita pendek — **harus disiapkan sebelum development scene ini dimulai.**

---

### FR-03 — The Adventures (Scene 3)
**Deskripsi:** Map/peta perjalanan interaktif dengan node-node momen: First Date, Favorite Food, Random Day, Movie Night, Special Moment.

**Trigger/Interaksi:** Klik node → modal terbuka menampilkan foto besar + cerita.

**Acceptance Criteria:**
- [ ] Minimal 5 node sesuai brief, masing-masing dengan icon berbeda.
- [ ] Modal menampilkan foto resolusi tinggi (tidak pecah/blur) + cerita, dan bisa ditutup (close button + klik di luar modal/overlay).
- [ ] Node yang sudah diklik diberi state visual berbeda (misal: checkmark/highlight) — opsional tapi direkomendasikan untuk memberi rasa progres.
- [ ] Modal responsive di mobile (tidak overflow keluar viewport).

**Dependency Konten:** 5 foto besar (1 per node), 5 cerita.

---

### FR-04 — Things You Never Knew (Scene 4)
**Deskripsi:** Background gelap dengan floating card berjudul "Open Secret"; saat dibuka menampilkan secret note singkat.

**Trigger/Interaksi:** Klik card → reveal teks pesan.

**Acceptance Criteria:**
- [ ] Total 10–20 secret notes tersedia (final jumlah disepakati di tahap konten — lihat checklist Bagian 10.3).
- [ ] Setiap card floating dengan animasi idle (subtle, tidak menyebabkan motion sickness — pertimbangkan `prefers-reduced-motion`).
- [ ] Card yang sudah dibuka tetap bisa dibuka ulang (tidak terkunci permanen) — atau, jika didesain "sekali buka", beri indikator visual jelas (misal jadi pudar/checked).
- [ ] Urutan card di-random setiap reload (opsional, untuk replayability) ATAU fixed order — **perlu keputusan desain.**

**Dependency Konten:** 10–20 teks secret note pendek (1–2 kalimat masing-masing).

---

### FR-05 — Birthday Museum (Scene 5)
**Deskripsi:** Galeri "museum" dengan exhibit bernomor (Exhibit #01, #02, dst), dikategorikan: The Smile, The Kindness, The Fighter, The Dreamer, The Chaos.

**Trigger/Interaksi:** Klik exhibit card besar → muncul foto + cerita terkait kategori tersebut.

**Acceptance Criteria:**
- [ ] Minimal 5 exhibit (1 per kategori) sesuai brief, bisa ditambah jika konten tersedia.
- [ ] Setiap exhibit punya: nomor urut, judul kategori, foto, dan cerita/deskripsi singkat yang relevan dengan kategori (misal "The Fighter" = cerita tentang ketangguhan Tasya).
- [ ] Layout galeri terasa seperti museum (grid card dengan frame/border style, bukan list biasa).

**Dependency Konten:** 5 foto (1 per kategori) + 5 cerita yang relevan secara tematik dengan nama kategori.

---

### FR-06 — Why You Matter (Scene 6)
**Deskripsi:** Section paling emosional berisi counter animasi (misal "100+ Smiles Created") dan card-card apresiasi.

**Trigger/Interaksi:** Counter beranimasi (count-up) saat section masuk viewport (ScrollTrigger).

**Acceptance Criteria:**
- [ ] Minimal 2 counter ditampilkan sesuai brief (boleh simbolis, tidak harus akurat literal — sudah dikonfirmasi di brief).
- [ ] Counter count-up dari 0 ke angka final dalam durasi singkat (1–2 detik), trigger sekali saat pertama masuk viewport (tidak berulang setiap scroll).
- [ ] Card apresiasi (jumlah final ditentukan saat konten disiapkan) menampilkan kalimat-kalimat penghargaan terhadap Tasya.

**Dependency Konten:** Angka-angka simbolis + label-nya, dan teks card apresiasi.

---

### FR-07 — Gift Room (Scene 7)
**Deskripsi:** Ruangan virtual berisi 5 gift yang masing-masing harus dibuka; setelah semua terbuka, Final Door ter-unlock.

**Trigger/Interaksi:** Klik tiap gift box → reveal isi gift sesuai jenisnya.

**Acceptance Criteria & Spesifikasi per Gift:**

| Gift | Jenis Konten | Acceptance Criteria |
|---|---|---|
| Gift #1 | Foto lucu | [ ] Foto tampil full-size dengan caption ringan/humor |
| Gift #2 | Playlist lagu | [ ] Embed player (Spotify/YouTube) atau list judul lagu yang bisa diklik |
| Gift #3 | Voice note | [ ] Audio player custom muncul, bisa play/pause, dengan durasi terlihat |
| Gift #4 | Video | [ ] Video player muncul, bisa play manual (tidak autoplay penuh tanpa kontrol) |
| Gift #5 | Surat mini | [ ] Teks surat singkat tampil dengan styling surat (bukan plain paragraph) |

**Logic Gating (Krusial):**
- [ ] Sistem mencatat status "opened" untuk masing-masing dari 5 gift (state di memory JS, tidak perlu backend).
- [ ] Tombol/akses ke "Final Door Unlocked" **hanya muncul setelah seluruh 5 gift berstatus opened**.
- [ ] Indikator progres (misal "3/5 Gifts Opened") ditampilkan agar user tahu masih ada gift yang belum dibuka.

**Dependency Konten:** Foto lucu, daftar/link playlist, file `voice-note.mp3`, file video pendek (atau reuse `final-message.mp4` jika berbeda dari Scene 11 — **perlu diklarifikasi**, lihat Open Questions), teks surat mini.

---

### FR-08 — The Final Door (Scene 8)
**Deskripsi:** Pintu bercahaya muncul setelah Gift Room selesai; tombol "Open Final Gift" memicu animasi pintu terbuka + flash putih sebagai transisi ke klimaks.

**Trigger/Interaksi:** Klik "Open Final Gift" (hanya muncul/aktif jika FR-07 gating terpenuhi).

**Acceptance Criteria:**
- [ ] Tombol tidak dapat diklik / tidak terlihat sebelum semua gift dibuka (re-validasi gating dari FR-07).
- [ ] Animasi pintu terbuka + flash putih berjalan smooth, durasi transisi ideal 1–2 detik (tidak terlalu lama hingga terasa lag).
- [ ] Transisi otomatis lanjut ke Scene 9 setelah flash selesai.

---

### FR-09 — Birthday Celebration (Scene 9)
**Deskripsi:** Klimaks emosional: confetti meledak, musik berubah ke BGM final, tulisan "HAPPY BIRTHDAY TASYA ❤️" muncul dengan animasi scale-in + glow.

**Trigger/Interaksi:** Otomatis setelah transisi dari Scene 8.

**Acceptance Criteria:**
- [ ] Confetti particle effect (tsParticles) muncul penuh, performant (tidak menyebabkan frame drop signifikan di mobile).
- [ ] BGM berganti dari `bgm-opening.mp3` ke `bgm-final.mp3` dengan crossfade halus (tidak terpotong kasar).
- [ ] Teks "HAPPY BIRTHDAY TASYA ❤️" muncul dengan scale-in + glow effect sesuai brief.
- [ ] Particle/confetti berhenti otomatis setelah beberapa detik (tidak infinite, demi performa) atau bisa di-trigger ulang dengan interaksi ringan.

**Dependency Konten:** `bgm-final.mp3`.

---

### FR-10 — Birthday Letter (Scene 10)
**Deskripsi:** Amplop muncul di layar; saat diklik, amplop terbuka dan menampilkan surat panjang dengan 4 bagian (Terima Kasih, Apresiasi, Harapan, Penutup), muncul dengan efek typewriter pelan.

**Trigger/Interaksi:** Klik amplop → animasi terbuka → teks surat muncul progresif.

**Acceptance Criteria:**
- [ ] Animasi amplop terbuka terlihat natural (flap amplop bergerak, bukan sekadar fade).
- [ ] Surat terbagi jelas dalam 4 bagian sesuai brief, masing-masing punya sub-heading implisit atau pemisah visual.
- [ ] Efek typewriter berjalan dengan kecepatan yang nyaman dibaca (rekomendasi: 30–50ms per karakter, dengan opsi "skip/tap to reveal all" agar user tidak terjebak menunggu jika ingin baca cepat).
- [ ] Teks surat final sudah di-review sebelum launch (lihat Risk #7 di Bagian 13).

**Dependency Konten:** Naskah surat lengkap (4 bagian) — **ini salah satu aset paling penting & sensitif, perlu waktu khusus untuk menulis dengan baik.**

---

### FR-11 — Video Message (Scene 11)
**Deskripsi:** Video pesan pribadi (durasi 1–2 menit), autoplay setelah user interaction sebelumnya (sesuai browser policy).

**Trigger/Interaksi:** Muncul otomatis setelah Scene 10 selesai, namun video **play via tombol manual** (bukan autoplay paksa) karena keterbatasan browser policy + UX yang lebih baik (user yang kontrol kapan mulai nonton).

**Acceptance Criteria:**
- [ ] Video player custom (bukan default browser ugly player) sesuai tema visual produk.
- [ ] Video punya kontrol play/pause, dan idealnya progress bar.
- [ ] Durasi final video 1–2 menit, ukuran file dioptimasi (lihat NFR Performance, Bagian 11.1) agar tidak lambat saat load.
- [ ] Fallback message jika video gagal load (misal: "Video sedang dimuat... jika gagal, [link alternatif]").

**Dependency Konten:** `final-message.mp4` (rekam & edit terlebih dahulu, durasi 1–2 menit).

---

### FR-12 — Epilogue (Scene 12)
**Deskripsi:** Kembali ke background malam; menampilkan closing line, counter "Together For XXX Days", diakhiri pesan "Thank You For Being Born ❤️".

**Trigger/Interaksi:** Otomatis lanjut dari Scene 11 (atau via tombol "Continue" jika Scene 11 perlu interaksi eksplisit).

**Acceptance Criteria:**
- [ ] Teks closing muncul sesuai brief ("This journey ends here. But our story doesn't.").
- [ ] Counter "Together For XXX Days" dihitung otomatis dari tanggal referensi tertentu (misal: tanggal jadian/pertama kenal) sampai tanggal saat ini — **perlu tanggal referensi pasti, lihat Open Questions.**
- [ ] Pesan penutup "Thank You For Being Born ❤️" menjadi elemen visual terakhir, dengan styling yang terasa "final" (bukan terpotong tiba-tiba).
- [ ] Tidak ada tombol "lanjut" lagi setelah ini — ini adalah end state dari experience (replay hanya via refresh page).

**Dependency Konten:** Tanggal referensi untuk counter "Together For XXX Days".

---

### FR-13 — Easter Eggs

| Easter Egg | Trigger | Acceptance Criteria |
|---|---|---|
| Hidden Stars | Klik bintang tertentu di background (Scene 1 atau scene malam lain) | [ ] Minimal 1 bintang interaktif per scene malam; klik memunculkan modal "Secret Unlocked" dengan pesan rahasia tambahan |
| Secret Gallery | Klik logo 5x berturut-turut | [ ] Setelah klik ke-5 dalam rentang waktu wajar (misal < 3 detik antar klik), muncul "Developer Mode" menampilkan foto-foto absurd/lucu berdua |
| Birthday Cake | Klik lilin pada elemen kue ulang tahun | [ ] Muncul prompt "Make A Wish"; setelah interaksi (klik/hold), animasi lilin padam (efek tiup/fade) |

**Catatan:** Easter egg bersifat **nice-to-have**, tidak boleh mengganggu main flow jika tidak ditemukan/tidak dimainkan oleh Tasya. Pastikan tidak ada dependency yang membuat main flow stuck jika easter egg di-skip.

---

## 11. Non-Functional Requirements (NFR)

### 11.1 Performance
- Total page weight per scene direkomendasikan **< 3–5 MB** (terutama foto & video) agar loading tetap cepat di koneksi mobile biasa.
- Gambar dikompres ke format **WebP**, target ukuran **< 300KB per foto** (resize sesuai dimensi tampil, jangan upload foto kamera mentah beresolusi penuh).
- Video (`final-message.mp4`) dikompres H.264, target **< 20MB** untuk durasi 1–2 menit; jika ukuran masih besar, pertimbangkan hosting di platform video (unlisted) dan embed.
- Audio file (`mp3`) di-encode pada bitrate wajar (128kbps cukup untuk BGM/voice note, tidak perlu lossless).
- Gunakan **lazy loading** untuk gambar/video yang belum masuk viewport (terutama di Scene 5 Museum & Scene 7 Gift Room yang berisi banyak asset).
- Preload asset kritikal (Scene 1–2) selama Scene 0 (Loading Screen) berjalan — lihat FR-00.

### 11.2 Compatibility
- Browser target: 2 versi terakhir dari Chrome, Safari (termasuk iOS Safari), Edge, Firefox.
- Wajib mobile-first (lihat Bagian 8.4).
- Audio/video harus punya **fallback graceful** jika format tidak didukung (test khusus di iOS Safari, yang sering punya restriction lebih ketat soal autoplay & format media).

### 11.3 Reliability & Availability
- Karena ini momen sekali (hari ulang tahun), **wajib dilakukan full end-to-end testing minimal H-2 sebelum tanggal rilis**, di device yang sama/sejenis dengan yang dipakai Tasya.
- Siapkan fallback manual: jika satu asset gagal load (broken image/video), pastikan tidak meng-crash seluruh flow — gunakan `onerror` handler untuk menampilkan placeholder yang tetap estetik.

### 11.4 Accessibility
- Sediakan tombol **mute/unmute** untuk audio yang mudah dijangkau di semua scene (bukan tersembunyi).
- Hormati setting `prefers-reduced-motion` pada device user — kurangi/skip animasi non-esensial (floating card di Scene 4, idle animation) jika setting ini aktif.
- Kontras warna teks-background dicek minimal AA (lihat catatan di Bagian 8.2).
- Touch target tombol minimal 44x44px di mobile.

### 11.5 Privacy & Security (Penting — Konten Sangat Personal)
- **URL tidak boleh mudah ditemukan/ditebak.** Gunakan slug acak (misal: `journey-to-you-x7k2p9.pages.dev`) bukan path tebakan seperti `/tasya` atau `/birthday`.
- Tambahkan `meta name="robots" content="noindex, nofollow"` agar tidak terindex Google.
- **Opsional namun direkomendasikan:** simple password/PIN gate sebelum Scene 1 dimulai (misal Tasya perlu input kata kunci tertentu yang relevan secara personal — bisa jadi bagian dari "game" itu sendiri, sejalan dengan tone playful produk).
- Tidak menggunakan analytics pihak ketiga yang mengumpulkan data personal (jika butuh tracking sederhana, gunakan self-hosted/privacy-respecting solution atau skip sama sekali — lihat Bagian 12).
- Pastikan repository Git (jika dipublish ke GitHub untuk auto-deploy Cloudflare Pages) di-set **private**, karena berisi foto & cerita personal.

---

## 12. Analytics & Tracking (Opsional / Nice-to-have)

Tidak wajib untuk MVP, namun jika diinginkan untuk mengetahui sejauh mana Tasya menjelajahi experience (misal: scene mana yang paling lama dilihat, apakah semua gift dibuka), opsi:
- Tracking sangat sederhana berbasis local state (tidak terkirim ke server) — hanya untuk debugging development, dihapus sebelum production.
- **Tidak direkomendasikan** memasang analytics pihak ketiga (Google Analytics dkk) karena ini personal/privacy-sensitive content dan tidak ada kebutuhan bisnis untuk itu.

---

## 13. Risks & Mitigations

| # | Risiko | Dampak | Mitigasi |
|---|---|---|---|
| 1 | Aset (foto/cerita/audio/video) belum siap tepat waktu | Tinggi — bisa menunda rilis | Buat deadline pengumpulan konten H-7 (lihat checklist Bagian 14), prioritaskan aset untuk scene MVP terlebih dahulu |
| 2 | Ukuran file besar → loading lambat | Sedang — merusak first impression | Kompresi gambar/video sebelum upload (lihat NFR 11.1), test di throttled network |
| 3 | Audio tidak bisa autoplay di mobile (browser policy) | Sedang — BGM tidak muncul di Scene 1 | Pastikan audio play dipicu oleh user gesture (klik "Begin Journey"), sudah dicatat di FR-01 |
| 4 | Device/browser Tasya tidak mendukung animasi GSAP/Lenis tertentu | Rendah-Sedang | Progressive enhancement: pastikan fallback CSS transition sederhana jika JS animasi gagal load |
| 5 | Link tersebar ke orang yang tidak dimaksud | Sedang — privasi konten personal bocor | Slug URL acak + opsional password gate (lihat NFR 11.5) |
| 6 | Waktu development tidak cukup sebelum hari-H | Tinggi | Tetapkan MVP scope jelas (Bagian 7.1), easter egg & scene sekunder bisa di-defer jika waktu sempit |
| 7 | Tone surat/cerita kurang pas secara personal | Sedang — mempengaruhi dampak emosional | Review draft surat (Scene 10) sebelum final, idealnya dibaca ulang dengan kondisi tenang, bukan rush di malam terakhir |
| 8 | Gift di Scene 7 & Video di Scene 11 menggunakan asset yang sama tanpa disadari (redundan) | Rendah | Klarifikasi sebelum produksi konten — lihat Open Questions #3 |

---

## 14. Konten/Asset Checklist (Pre-Launch)

| Scene | Aset yang Dibutuhkan | Jumlah | Status |
|---|---|---|---|
| Scene 2 — The Beginning | Foto + tanggal + cerita pendek per milestone | 4 | ☐ |
| Scene 3 — The Adventures | Foto besar + cerita per node | 5 | ☐ |
| Scene 4 — Secrets | Teks secret note | 10–20 | ☐ |
| Scene 5 — Museum | Foto + cerita per kategori | 5 | ☐ |
| Scene 6 — Why You Matter | Angka simbolis + label, teks apresiasi | 2 counter + N card | ☐ |
| Scene 7 — Gift Room | Foto lucu, playlist, voice note, video, surat mini | 5 jenis | ☐ |
| Scene 9 — Celebration | `bgm-final.mp3` | 1 | ☐ |
| Scene 10 — Letter | Naskah surat 4 bagian | 1 dokumen | ☐ |
| Scene 11 — Video | `final-message.mp4` (1–2 menit) | 1 | ☐ |
| Scene 12 — Epilogue | Tanggal referensi "Together For XXX Days" | 1 tanggal | ☐ |
| Easter Egg — Secret Gallery | Foto-foto absurd berdua | Sebebas mau (rekomendasi 5–10) | ☐ |
| Global | `bgm-opening.mp3` | 1 | ☐ |

> Disarankan membuat satu folder/drive bersama untuk mengumpulkan semua aset ini sebelum development dimulai, agar tidak menghambat proses build.

---

## 15. Timeline & Milestones (Rencana Fase, Relatif)

> **Catatan:** Tanggal target rilis belum diisi di brief asli. Isi tanggal ulang tahun Tasya di Bagian 1, lalu hitung mundur (H-X) menggunakan fase berikut sebagai acuan:

| Fase | Durasi Estimasi | Output |
|---|---|---|
| 1. Finalisasi PRD & Scope | H-14 s/d H-12 | PRD disetujui, scope MVP jelas |
| 2. Pengumpulan Konten (foto, cerita, audio, video) | H-12 s/d H-7 | Semua aset di checklist Bagian 14 terkumpul |
| 3. Setup Project & Design System | H-10 s/d H-8 | Tailwind config, color/typography token siap, folder structure dibuat |
| 4. Development Scene 0–6 | H-8 s/d H-5 | Loading, Opening, Timeline, Map, Secrets, Museum, Counter selesai |
| 5. Development Scene 7–12 + Easter Eggs | H-5 s/d H-3 | Gift Room, Final Door, Celebration, Letter, Video, Epilogue, easter eggs selesai |
| 6. Integrasi Audio/Video & Optimasi Asset | H-3 s/d H-2 | Semua media terkompresi & terintegrasi |
| 7. End-to-End Testing (lihat NFR 11.3) | H-2 | Testing penuh di device target, fix bug kritikal |
| 8. Deploy ke Cloudflare Pages + Privacy Setup | H-1 | Live di URL privat, password gate (jika dipakai) aktif |
| 9. **Launch / Kirim Link ke Tasya** | H-0 | 🎉 |

---

## 16. Definition of Done (Keseluruhan Produk)

Produk dianggap **selesai dan siap rilis** jika:
- [ ] Semua FR-00 s/d FR-12 berfungsi sesuai acceptance criteria tanpa bug kritikal.
- [ ] Semua aset di checklist Bagian 14 sudah terisi (tidak ada placeholder/lorem ipsum yang tersisa).
- [ ] Sudah diuji end-to-end minimal sekali penuh dari awal sampai akhir tanpa stuck.
- [ ] Sudah diuji di device & browser yang sama/sejenis dengan yang akan dipakai Tasya.
- [ ] Privacy setup (URL slug acak, noindex, password gate jika dipakai) sudah aktif.
- [ ] Performance: load time awal < 5 detik di koneksi 4G normal.
- [ ] Surat (Scene 10) dan video (Scene 11) sudah final dan di-review minimal sekali oleh creator dengan kepala dingin (bukan H-1 malam terburu-buru).

---

## 17. Open Questions / Keputusan yang Dibutuhkan

1. **Tanggal ulang tahun Tasya** — diperlukan untuk menghitung timeline H-X dan counter "Together For XXX Days" (Scene 12) butuh tanggal referensi mulai (kapan dihitung dari).
2. **Device target** — apakah Tasya akan membuka dari iOS atau Android? (mempengaruhi prioritas testing).
3. **Apakah Gift #4 (video) di Scene 7 sama atau berbeda dengan video di Scene 11?** Jika sama, hindari redundansi; jika beda, perlu video kedua.
4. **Apakah produk ini privat ketat (hanya Tasya) atau boleh dilihat juga oleh teman dekat/keluarga?** Menentukan apakah password gate wajib atau opsional.
5. **Apakah replay/progress disimpan** (misal jika Tasya menutup browser di tengah Gift Room, apakah saat dibuka lagi gift yang sudah terbuka tetap tercatat) atau **setiap sesi mulai dari awal**? Ini mempengaruhi kebutuhan local storage/state persistence.
6. **Jumlah final secret notes** (10 atau 20, atau di antara) — mempengaruhi waktu penulisan konten.
7. **Apakah perlu custom domain**, atau cukup pakai subdomain bawaan Cloudflare Pages (`*.pages.dev`)?

---

## 18. Lampiran

### Lampiran A — Sumber Brief Asli
Dokumen ini dikembangkan berdasarkan creative brief awal berjudul *"Tasya Journey — A Birthday Adventure For Tasya"* yang memuat objective, design direction, tech stack, folder structure, user flow (Scene 0–12), dan easter eggs. PRD ini memformalkan brief tersebut menjadi requirement yang terstruktur, lengkap dengan acceptance criteria, NFR, data/asset checklist, risk register, dan timeline yang tidak ada di brief asli.

### Lampiran B — Referensi Skema Data (untuk Developer)

**`data/memories.json`** (struktur usulan):
```json
{
  "milestones": [
    {
      "id": "m1",
      "title": "Pertama Kenal",
      "date": "2023-03-12",
      "photo": "assets/images/memories/m1.webp",
      "story": "Teks cerita pendek..."
    }
  ],
  "adventures": [
    {
      "id": "a1",
      "title": "First Date",
      "icon": "🎡",
      "photo": "assets/images/memories/a1.webp",
      "story": "Teks cerita..."
    }
  ],
  "museum": [
    {
      "id": "ex01",
      "category": "The Smile",
      "exhibitNumber": 1,
      "photo": "assets/images/museum/ex01.webp",
      "story": "Teks cerita relevan kategori..."
    }
  ]
}
```

**`data/reasons.json`** (struktur usulan):
```json
{
  "secrets": [
    { "id": "s1", "text": "Aku selalu senang ketika melihat notifikasi darimu." }
  ],
  "appreciations": [
    { "id": "ap1", "text": "Teks card apresiasi..." }
  ],
  "counters": [
    { "label": "Smiles Created", "value": 100, "suffix": "+" },
    { "label": "Times You Made My Day Better", "value": 999, "suffix": "+" }
  ]
}
```

> Memisahkan konten ke file JSON ini memungkinkan **update teks/cerita tanpa menyentuh kode JS/HTML** — penting karena konten kemungkinan akan direvisi berkali-kali sampai mendekati deadline.

---

*Selesai. Dokumen ini adalah living document — update Bagian 17 (Open Questions) begitu keputusan diambil, dan checklist di Bagian 14 begitu aset terkumpul.*
