// Materi Indikator Teknikal
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "indikator",
  name: "Indikator Teknikal",
  role: "Modul 06",
  initials: "06",
  image: "assets/images/kelas-yoga.jpg",
  title: "Moving Average, RSI, dan MACD",
  desc: "Memakai indikator sebagai alat bantu konfirmasi, bukan sebagai penentu keputusan tunggal.",
  members: 102,
  levels: [
    {
      id: "l1",
      title: "Indikator Inti",
      desc: "Tiga indikator paling umum beserta batasannya.",
      modules: [
        {
          id: "1-1",
          title: "Moving Average (SMA dan EMA)",
          desc: "Membaca arah tren dari rata-rata harga.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Moving Average menghaluskan harga menjadi satu garis sehingga arah tren lebih mudah terlihat. SMA memberi bobot sama pada semua data, EMA memberi bobot lebih besar pada data terbaru." },
            { t: "points", items: ["Harga di atas MA dan MA menanjak umumnya menandakan tren naik.", "Harga di bawah MA dan MA menurun umumnya menandakan tren turun.", "MA bisa berfungsi sebagai area support atau resistance dinamis.", "Persilangan dua MA sering dipakai sebagai sinyal perubahan tren."] },
            { t: "note", label: "Keterbatasan", x: "MA bersifat lagging. Ia mengikuti harga, bukan memprediksinya, dan sering memberi sinyal palsu saat pasar sideways." }
          ]
        },
        {
          id: "1-2",
          title: "RSI dan Kondisi Jenuh",
          desc: "Mengukur kekuatan momentum dan potensi kelelahan tren.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "RSI bergerak antara 0 dan 100 dan mengukur kecepatan serta besar perubahan harga terbaru." },
            { t: "points", items: ["Di atas 70 sering disebut jenuh beli.", "Di bawah 30 sering disebut jenuh jual.", "Pada tren kuat, RSI bisa bertahan di zona jenuh sangat lama.", "Divergence terjadi saat harga membuat high baru tetapi RSI gagal mengikuti."] },
            { t: "note", label: "Kesalahan Umum", x: "Menjual hanya karena RSI di atas 70 adalah jebakan klasik. Jenuh beli bukan berarti harga pasti turun." }
          ]
        },
        {
          id: "1-3",
          title: "MACD dan Bahaya Menumpuk Indikator",
          desc: "Momentum tren dan alasan mengapa lebih banyak indikator tidak berarti lebih akurat.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "MACD membandingkan dua EMA untuk menunjukkan momentum. Persilangan garis MACD dengan garis sinyal dan perubahan histogram dipakai sebagai petunjuk pergeseran momentum." },
            { t: "points", items: ["Histogram membesar menandakan momentum menguat.", "Histogram mengecil menandakan momentum melemah.", "Persilangan di dekat garis nol punya bobot berbeda dari persilangan yang jauh dari nol."] },
            { t: "note", label: "Prinsip", x: "Banyak indikator berasal dari data harga yang sama sehingga memberi informasi yang tumpang tindih. Pilih satu atau dua yang kamu pahami sepenuhnya." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Kelemahan utama Moving Average adalah?", opts: ["Bersifat lagging", "Tidak bisa dipakai di emas", "Hanya jalan di timeframe M1", "Terlalu cepat"], a: 0, why: "MA dihitung dari harga lampau sehingga selalu tertinggal dari pergerakan harga." },
          { q: "RSI di atas 70 pada tren naik yang kuat berarti?", opts: ["Harga wajib turun", "Bisa bertahan lama di zona jenuh", "Indikator rusak", "Tren sudah selesai"], a: 1, why: "Pada tren kuat, RSI sering menetap di zona jenuh tanpa pembalikan." },
          { q: "Divergence bearish terjadi saat?", opts: ["Harga membuat high baru tetapi RSI tidak", "Harga dan RSI sama-sama turun", "RSI tepat di angka 50", "MA bersilangan"], a: 0, why: "Harga naik lebih tinggi sementara momentum melemah, tanda tenaga tren berkurang." },
          { q: "Mengapa menumpuk banyak indikator kurang efektif?", opts: ["Semuanya berasal dari data harga yang sama", "Chart jadi lebih cepat", "Broker melarangnya", "Indikator saling menghapus"], a: 0, why: "Informasinya tumpang tindih sehingga tidak menambah keyakinan nyata." }
        ]
      }
    }
  ]
});
