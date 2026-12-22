// Materi Candlestick dan Price Action
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "priceaction",
  name: "Price Action",
  role: "Modul 05",
  initials: "05",
  image: "assets/images/kelas-dzeard.jpg",
  title: "Candlestick, Pola Harga, dan Support Resistance",
  desc: "Membaca perilaku harga langsung dari candle tanpa bergantung pada indikator.",
  members: 134,
  levels: [
    {
      id: "l1",
      title: "Membaca Candle dan Level",
      desc: "Anatomi candle, pola penting, serta area support dan resistance.",
      modules: [
        {
          id: "1-1",
          title: "Anatomi Candlestick",
          desc: "Body, sumbu, dan apa yang diceritakan oleh sebuah candle.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Satu candle merangkum pertarungan pembeli dan penjual dalam satu periode. Ia punya empat harga: open, high, low, dan close." },
            { t: "points", items: ["Body menunjukkan jarak antara open dan close.", "Sumbu atas dan bawah menunjukkan harga ekstrem yang akhirnya ditolak.", "Body besar dengan sumbu kecil menandakan dorongan kuat satu arah.", "Sumbu panjang menandakan penolakan harga di area tersebut."] },
            { t: "note", label: "Ingat", x: "Candle baru bermakna jika sudah close. Candle yang masih berjalan bisa berubah total sebelum penutupan." }
          ]
        },
        {
          id: "1-2",
          title: "Pin Bar, Engulfing, dan Inside Bar",
          desc: "Tiga pola candle yang paling sering dipakai sebagai konfirmasi.",
          time: "5 menit baca",
          blocks: [
            { t: "h", x: "Pin Bar" },
            { t: "p", x: "Candle dengan sumbu panjang dan body kecil. Sumbu panjang di bawah di area support menunjukkan penolakan harga turun." },
            { t: "h", x: "Engulfing" },
            { t: "p", x: "Body candle kedua menelan seluruh body candle sebelumnya dengan arah berlawanan. Ia menandakan pergeseran kendali antara pembeli dan penjual." },
            { t: "h", x: "Inside Bar" },
            { t: "p", x: "Candle yang range-nya berada di dalam candle sebelumnya. Ini fase konsolidasi sebelum harga memilih arah." },
            { t: "note", label: "Konteks Menentukan", x: "Pola candle tanpa level yang jelas hanyalah noise. Cari polanya di support, resistance, atau zona penting, bukan di tengah ruang kosong." }
          ]
        },
        {
          id: "1-3",
          title: "Support, Resistance, dan Retest",
          desc: "Area tempat harga sering berbalik atau tertahan.",
          time: "5 menit baca",
          blocks: [
            { t: "points", items: ["Support: area di bawah harga tempat pembeli sering muncul.", "Resistance: area di atas harga tempat penjual sering muncul.", "Gambar level sebagai zona, bukan garis setipis rambut.", "Level yang sudah ditembus dengan body close sering berbalik fungsi."] },
            { t: "p", x: "Setelah resistance ditembus, harga sering kembali menguji area itu dari atas. Proses ini disebut retest, dan resistance lama bisa berubah menjadi support baru." },
            { t: "note", label: "Aturan Praktis", x: "Semakin sering sebuah level diuji, semakin banyak order yang menumpuk di sana, dan semakin besar kemungkinan ia akhirnya patah." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Sumbu panjang di bawah body pada area support biasanya menandakan?", opts: ["Penolakan harga turun", "Tren turun lanjut", "Pasar tutup", "Spread melebar"], a: 0, why: "Sumbu bawah panjang berarti harga turun lalu ditolak dan dibeli kembali." },
          { q: "Inside bar menandakan?", opts: ["Konsolidasi sebelum harga memilih arah", "Tren pasti berlanjut", "Berita akan rilis", "Pembalikan pasti terjadi"], a: 0, why: "Range yang menyempit di dalam candle sebelumnya adalah fase konsolidasi." },
          { q: "Mengapa support dan resistance digambar sebagai zona?", opts: ["Karena harga bereaksi di area, bukan di satu angka", "Supaya chart terlihat penuh", "Karena garis tidak bisa digambar", "Tidak ada alasan khusus"], a: 0, why: "Order menumpuk di rentang harga, sehingga zona lebih realistis daripada satu garis." },
          { q: "Setelah resistance ditembus body close dan diuji ulang dari atas, area itu berpotensi menjadi?", opts: ["Support baru", "Resistance yang lebih kuat", "Zona tidak berguna", "Equilibrium"], a: 0, why: "Pergantian fungsi level setelah retest adalah konsep support dan resistance flip." }
        ]
      }
    }
  ]
});
