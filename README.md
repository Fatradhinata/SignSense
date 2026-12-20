# SignSense

Aplikasi web penerjemah Bahasa Isyarat Indonesia (BISINDO) secara real-time menggunakan kamera browser. Seluruh proses deteksi tangan dan klasifikasi gestur berjalan langsung di sisi klien (browser) tanpa mengirim video ke server.

Live demo: https://signsense-five.vercel.app/

## Fitur

1. **Dashboard**: Ringkasan sistem, akses cepat ke fitur penerjemah dan kamus, serta daftar kosakata populer.
2. **Penerjemah Isyarat**: Deteksi gestur tangan real-time melalui webcam untuk mengenali 38 kosakata BISINDO, merangkai kalimat otomatis, dan membacakannya dengan Text-to-Speech Bahasa Indonesia.
3. **Kamus BISINDO**: Daftar 38 kosakata lengkap dengan pencarian, filter abjad, ilustrasi pose, dan panduan gerakan 3 langkah.
4. **Cara Kerja & Stack**: Penjelasan alur kerja sistem, struktur model, serta tautan ke halaman dokumentasi teknis (`dokumentasi.html`).

## Teknologi yang Digunakan

- **Antarmuka**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Pelacakan Tangan**: Google MediaPipe Hands (ekstraksi 21 titik landmark per tangan, total 126 fitur 3D dengan normalisasi Union ROI)
- **Model Klasifikasi**: Multi-Layer Perceptron (arsitektur `126 -> 256 -> 128 -> 38` kelas) yang diekspor ke `model/model_weights.json` (578 KB) dan dijalankan dengan fungsi `predictMLP()` di JavaScript
- **Stabilitas Prediksi**: Temporal Stability Buffer (jendela waktu 1,0 detik dengan ambang keyakinan minimal 50%)
- **Pelafalan & Audio**: Web Speech API dan Web Audio API

## Cara Menjalankan Secara Lokal

1. Clone repositori ini:
   ```bash
   git clone https://github.com/fatradhinata/signsense.git
   cd signsense
   ```
2. Jalankan static HTTP server (akses kamera `getUserMedia` membutuhkan `localhost` atau HTTPS):
   ```bash
   python -m http.server 8000
   ```
3. Buka `http://localhost:8000` di browser (Chrome/Edge disarankan), lalu izinkan akses kamera pada menu **Penerjemah Isyarat**.

## Cara Menggunakan

1. Buka menu **Penerjemah Isyarat** dan klik tombol aktifkan kamera.
2. Pastikan tangan terlihat jelas dengan pencahayaan cukup di depan kamera.
3. Peragakan salah satu dari 38 gestur BISINDO dan tahan posisi sekitar 1 detik hingga kata terkunci ke dalam rangkaian kalimat.
4. Gunakan tombol **Bicara** untuk membacakan kalimat atau buka **Kamus BISINDO** untuk melihat referensi pose setiap kata.
