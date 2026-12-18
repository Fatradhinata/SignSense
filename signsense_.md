# SignSense — Ringkasan Lengkap Proyek (Sumber Kebenaran untuk Laporan & Presentasi)

Dokumen ini berisi seluruh fakta teknis, arsitektur AI, dataset, hasil evaluasi akurasi, tampilan UI, serta panduan revisi laporan untuk proyek **SignSense (Penerjemah Bahasa Isyarat Indonesia / BISINDO Real-Time Berbasis Lightweight Edge-AI Web)**.

- **Web Live (Vercel):** https://signsense-five.vercel.app/
- **Repositori GitHub:** https://github.com/Fatradhinata/SignSense

---

## 1. Konsep Utama & Letak AI-nya
SignSense adalah aplikasi web **Lightweight Edge-AI** (100% *client-side inference* di browser pengguna, tanpa server GPU/backend). Artinya, seluruh proses kamera dan kecerdasan buatan berjalan langsung di HP atau laptop pengguna sehingga video tidak pernah dikirim ke internet.

Terdapat **2 lapis AI** + **1 tahap penstabilan**:
1. **AI Tahap 1 — Computer Vision (`Google MediaPipe Hands`):**
   - Mendeteksi tangan dari frame kamera dan memetakan **21 titik sendi 3D (landmark)** per tangan.
   - Mendukung hingga **2 tangan sekaligus** = **42 titik × 3 koordinat `(x, y, z)` = 126 fitur numerik** (`lh_0_x` sampai `rh_20_z`).
   - Seluruh koordinat dinormalisasi ke kotak gabungan tangan (**Union Hand ROI + padding 25%**), sehingga jarak tangan dekat maupun jauh tetap terbaca konsisten.
2. **AI Tahap 2 — Klasifikasi Gestur (`Pure-JS Multi-Layer Perceptron / MLP`):**
   - Menerima **126 angka fitur**, menstandardisasi dengan parameter `StandardScaler` (`mean` & `scale`), lalu memprosesnya melalui jaringan saraf **MLP 2 hidden layer `(256, 128)`** beraktivasi **ReLU** dan output **Softmax** ke **38 kelas kata**.
   - Bobot model diekspor menjadi file JSON ringan **`model/model_weights.json`** berukuran **578 KB** dan dieksekusi langsung dengan `Float32Array` JavaScript (`predictMLP()`) dengan latensi **`< 1 ms` per frame** (30–60 FPS).
3. **Post-Processing (`Temporal Stability Buffer`):**
   - Prediksi harus melewati ambang batas keyakinan **`CONF_THRESHOLD >= 50%`** dan ditahan stabil selama **`1,0 detik` (`1000 ms`)** dengan *majority voting* sebelum kata dikunci ke kalimat.

> **Penting (Klarifikasi Teknis):**
> Sistem web SignSense **TIDAK** menggunakan `TensorFlow.js`, **TIDAK** menggunakan `GRU` / `LSTM`, **TIDAK** menggunakan kuantisasi `INT8`, dan **TIDAK** menggunakan `ReactJs`.
> Yang benar adalah: **MediaPipe Hands + Pure-JS MLP (`model_weights.json`, 578 KB)** dengan frontend **HTML5 + Tailwind CSS + Vanilla JavaScript**.

---

## 2. Tech Stack & Fungsi Setiap Library
| Teknologi / Library | Peran | Fungsi |
| :--- | :--- | :--- |
| **`@mediapipe/hands`** (`drawing_utils`) | Computer Vision (WebAssembly) | Melacak 21 titik sendi 3D per tangan secara real-time di browser dan menggambar kerangka biru di kanvas. |
| **Pure-JS MLP (`model_weights.json`)** | Deep Learning Inference | Menjalankan perkalian matriks neural network langsung di JavaScript (`Float32Array`) tanpa library AI berat, ukuran 578 KB, latensi `< 1 ms`. |
| **WebRTC (`navigator.mediaDevices.getUserMedia`)** | Akuisisi Kamera | Mengakses kamera laptop/HP (dukungan kamera depan/belakang & *wide* 1280×720) secara lokal tanpa mengirim video ke server. |
| **Python (`Scikit-Learn`, `OpenCV`, `Pandas`)** | Pelatihan Model (Offline) | Dipakai sebelum web dirilis untuk membaca video dataset `.mp4`, mengekstrak 126 fitur ke CSV, normalisasi `StandardScaler`, melatih `MLPClassifier`, dan mengekspor bobot ke JSON. *(Bisa dijalankan di Python lokal maupun Google Colab).* |
| **HTML5, Tailwind CSS, Vanilla JS** | Antarmuka Web Statis | Membangun web ringan tanpa backend server, di-host gratis di Vercel (`https://signsense-five.vercel.app/`). |
| **Web Audio API** | Efek Suara | Memutar bunyi konfirmasi (*chime*) saat kata berhasil dikunci oleh buffer 1 detik. |

---

## 3. Dataset & 38 Kosakata BISINDO Asli
Model dilatih dari rekaman video gestur BISINDO asli (format `.mp4`, ~20–30 video pendek berdurasi 2–4 detik per kata) yang diekstrak ke `bisindo_dataset.csv` oleh `src/capture_dataset.py`, lalu dibagi secara *stratified* (**80% train, 20% test**).

**Daftar Lengkap 38 Kosakata Target:**
1. `Apa`
2. `Baik`
3. `Belajar`
4. `Berangkat`
5. `Berapa`
6. `Bersama`
7. `Bertemu`
8. `Boleh`
9. `Dari`
10. `Dimana`
11. `Halo`
12. `Kalau`
13. `Kamu`
14. `Kantor`
15. `Kapan`
16. `Kenapa`
17. `Kita`
18. `Lagi`
19. `Maaf`
20. `Makan`
21. `Mandi`
22. `Marah`
23. `Masalah`
24. `Melihat`
25. `Menulis`
26. `Minum`
27. `Nama`
28. `Ramah`
29. `Rumah`
30. `Sabar`
31. `Sampai`
32. `Saya`
33. `Sedih`
34. `Senang`
35. `Siapa`
36. `Teman`
37. `Terimakasih`
38. `Waktu`

*(Catatan: Kata seperti `Tolong`, `Dokter`, `Sakit`, `Obat`, `Ya`, `Tidak`, `Butuh`, `Bantu`, `Selesai` **TIDAK ADA** di model ini).*

---

## 4. Hasil Evaluasi Akurasi & Analisis Keterbatasan
- **Jumlah Data Uji:** 6.279 sampel (20% test split).
- **Presisi Rata-rata (Weighted Precision):** **85,4%**.
- **Akurasi Uji Mentah (Frame-by-Frame):** **71,6% – 72,4%** (jauh di atas tebakan acak 38 kelas = 2,6%).
- **Kata dengan Akurasi (F1-Score) Tertinggi:**
  - `Masalah` (93,3%), `Sabar` (92,4%), `Saya` (90,7%), `Sedih` (90,2%), `Kapan` (89,1%), `Berapa` (87,4%), `Kita` (87,2%), `Kantor` (86,1%), `Halo` (84,3%).
- **Alasan Mengapa Beberapa Gestur Kadang Kurang Akurat:**
  1. **Pembacaan Statis (Frame-by-Frame) vs Gestur Dinamis:** Model MLP membaca posisi tangan per satu frame, bukan urutan gerak video dari awal sampai akhir. Akibatnya, kata yang butuh ayunan tangan (seperti `Rumah` atau `Mandi`) kadang mirip dengan gestur lain (seperti `Ramah`) di pertengahan gerakan.
  2. **Occlusion & Pencahayaan:** Jika jari saling menutupi dari sudut kamera atau ruangan terlalu gelap/*backlight*, estimasi koordinat sendi (`x, y, z`) dari MediaPipe dapat bergeser. Di web, efek ini diredam oleh **Temporal Stability Buffer 1,0 detik**.

---

## 5. Struktur Menu & Tampilan Web Terbaru
Aplikasi terdiri atas 4 menu utama di sidebar + 1 halaman dokumentasi terpisah:
1. **Dashboard:** Halaman beranda berisi ringkasan platform, tombol utama *Aktifkan Kamera AI*, akses cepat fitur, contoh gestur, dan daftar kosakata populer.
2. **Penerjemah Isyarat:** Halaman kamera real-time 1 kolom terpusat (dengan *bounding box* & kerangka tangan biru, *live prediction pill*, pemilih kamera, serta bar hasil terjemahan dan *progress bar* Tahan Gestur langsung di bawah video kamera).
3. **Kamus BISINDO:** Kumpulan 38 kosakata BISINDO dengan pencarian, filter huruf A–Z, filter 6 kategori (*Greetings, Daily Conversation, Pronouns, Questions, Emotions, Places & Time*), foto referensi pose, dan halaman detail panduan gerakan 3 langkah.
4. **Cara Kerja & Stack:** Penjelasan ringkas letak AI, alur kerja, cara sistem berjalan di browser, tech stack, akurasi & keterbatasan, serta tombol menuju **`dokumentasi.html`** (halaman dokumentasi teknis lengkap tanpa sidebar).

---

## 6. Checklist Revisi untuk Laporan Word (`SignSense - AoL Artificial Intelligence.docx`)
Jika menyusun atau memperbaiki laporan Word berdasarkan dokumen ini, pastikan hal-hal berikut sudah diperbaiki:
1. Ganti semua penyebutan **`TensorFlow.js`**, **`GRU`**, dan **`kuantisasi INT8`** menjadi **Pure-JS Multi-Layer Perceptron (MLP)** dengan ekspor bobot JSON ringan (**578 KB**).
2. Ganti **`ReactJs`** menjadi **HTML5, Tailwind CSS, Vanilla JavaScript**.
3. Di bagian training model, hapus **`TensorFlow/Keras`** dan ganti menjadi **Python (`Scikit-Learn`, `OpenCV`, `Pandas`)** (boleh tetap menyebut Google Colab sebagai opsi lingkungan training).
4. Perbaiki penjelasan fitur: bukan 63 fitur 1 tangan / urutan `30 × 63` frame / normalisasi pergelangan tangan, melainkan **126 fitur (2 tangan, 42 titik × 3 koordinat)** dengan normalisasi **Union Hand ROI (+25% padding) + `StandardScaler`** dan **Temporal Stability Buffer 1,0 detik (`>= 50%`)**.
5. Sesuaikan daftar **38 kosakata** dengan daftar pada Bagian 3 di atas (dan ubah angka `15 kosakata` di Lampiran 3 menjadi `38 kosakata`).
6. Cantumkan evaluasi akurasi riil (**Presisi 85,4%, Akurasi mentah 71,6%–72,4% dari 6.279 sampel uji**) beserta alasan keterbatasannya.
7. Perbarui deskripsi UI di Lampiran 5 menjadi **1 kolom terpusat** dengan bar hasil langsung di bawah kamera (bukan 2 panel dengan tombol salin teks).
8. Perbaiki Daftar Pustaka: hapus duplikat sitasi `Zhang et al. (2020)` dan `Lugaresi et al. (2019)`, serta ganti referensi `Smilkov et al. (2019)` / `Polino et al. (2018)` dengan referensi Scikit-Learn (`Pedregosa et al., 2011`).
9. Perbaiki typo: penomoran Bab 3 yang ganda (`3.1`, `3.2.5`), `"Pengujian Pengujian"`, kurung siku *placeholder* (`[38]`, `[nilai, misalnya 0,8]`, dll.), tahun anggaran `2024` di Lampiran 4, serta sesuaikan anggaran Cloud VPS agar konsisten dengan deployment statis gratis di Vercel.
