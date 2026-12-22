// Materi Analisis Multi Timeframe
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "mtf",
  name: "Multi Timeframe",
  role: "Modul 08",
  initials: "08",
  image: "assets/images/kelas-dzeard.jpg",
  title: "Analisa Top-Down dari Timeframe Besar ke Kecil",
  desc: "Menyelaraskan bias timeframe besar dengan entry di timeframe kecil agar tidak melawan arus.",
  members: 97,
  levels: [
    {
      id: "l1",
      title: "Alur Top-Down",
      desc: "Dari bias besar sampai konfirmasi entry.",
      modules: [
        {
          id: "1-1",
          title: "Konsep Top-Down",
          desc: "Mengapa analisa selalu dimulai dari timeframe besar.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Timeframe besar menunjukkan arah dan level penting. Timeframe kecil menunjukkan waktu masuk yang presisi. Mencampur keduanya tanpa urutan membuat keputusan saling bertentangan." },
            { t: "points", items: ["Langkah 1: tentukan bias dan level besar di timeframe tinggi.", "Langkah 2: tunggu harga menyentuh area yang relevan.", "Langkah 3: cari konfirmasi di timeframe rendah.", "Langkah 4: hitung stop loss dan target, lalu eksekusi."] },
            { t: "note", label: "Aturan", x: "Timeframe kecil tidak boleh membatalkan bias timeframe besar. Ia hanya dipakai untuk memperhalus waktu masuk." }
          ]
        },
        {
          id: "1-2",
          title: "Memilih Kombinasi Timeframe",
          desc: "Pasangan timeframe yang umum dan jarak antar level.",
          time: "4 menit baca",
          blocks: [
            { t: "points", items: ["Swing: H4 atau Daily untuk bias, H1 untuk setup, M15 untuk entry.", "Intraday: H1 untuk bias, M15 untuk setup, M5 untuk entry.", "Scalping: M15 untuk bias, M5 untuk setup, M1 untuk entry."] },
            { t: "p", x: "Jaga rasio sekitar empat sampai enam kali antar timeframe. Jarak yang terlalu dekat memberi informasi berulang, jarak yang terlalu jauh membuat konteksnya putus." },
            { t: "note", label: "Konsistensi", x: "Pilih satu kombinasi dan pakai berulang sampai kamu hafal karakternya. Berpindah kombinasi setiap hari membuat hasil sulit dievaluasi." }
          ]
        },
        {
          id: "1-3",
          title: "Menyelaraskan Bias dan Konfirmasi",
          desc: "Apa yang dilakukan ketika dua timeframe bertentangan.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Kadang timeframe besar bullish sementara timeframe kecil sedang turun. Itu bukan konflik, melainkan koreksi di dalam tren besar." },
            { t: "points", items: ["Searah bias besar: setup lebih bernilai, boleh memakai target lebih jauh.", "Melawan bias besar: perlakukan sebagai trade berisiko tinggi dengan target dan ukuran lot lebih kecil.", "Bias besar tidak jelas: lebih baik tidak masuk."] },
            { t: "note", label: "Ingat", x: "Entry yang searah dengan timeframe besar memberi probabilitas yang lebih baik dibanding entry yang hanya terlihat bagus di timeframe kecil." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Urutan analisa top-down yang benar adalah?", opts: ["Bias besar, area, konfirmasi kecil, eksekusi", "Entry dulu lalu cari bias", "Hanya melihat M1", "Hanya melihat indikator"], a: 0, why: "Konteks besar ditentukan lebih dulu, baru waktu masuk dipertajam di timeframe kecil." },
          { q: "Kombinasi timeframe yang umum untuk intraday adalah?", opts: ["H1, M15, M5", "Weekly, Monthly, Yearly", "M1 saja", "H4, D1, W1 untuk entry"], a: 0, why: "H1 untuk bias, M15 untuk setup, dan M5 untuk entry adalah susunan intraday yang umum." },
          { q: "Jika timeframe kecil turun sementara bias besar naik, itu biasanya?", opts: ["Koreksi di dalam tren besar", "Pasti pembalikan tren", "Kesalahan data", "Tanda untuk tidak pernah buy"], a: 0, why: "Pergerakan melawan arah di timeframe kecil sering hanya koreksi dari tren yang lebih besar." },
          { q: "Jika bias timeframe besar tidak jelas, tindakan terbaik adalah?", opts: ["Tidak masuk dan menunggu kejelasan", "Menambah lot", "Menutup stop loss", "Berpindah ke timeframe lebih kecil"], a: 0, why: "Tanpa bias yang jelas peluang kalah lebih besar. Menunggu adalah keputusan yang sah." }
        ]
      }
    }
  ]
});
