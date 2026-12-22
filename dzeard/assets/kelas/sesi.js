// Materi Sesi Pasar dan Timing
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "sesi",
  name: "Sesi Pasar dan Timing",
  role: "Modul 07",
  initials: "07",
  image: "assets/images/kelas-ilham.jpg",
  title: "Kapan Pasar Bergerak dan Kapan Sebaiknya Menunggu",
  desc: "Memahami karakter sesi Asia, London, dan New York agar waktu entry lebih tepat.",
  members: 88,
  levels: [
    {
      id: "l1",
      title: "Karakter Sesi",
      desc: "Jam aktif, volatilitas, dan waktu yang sebaiknya dihindari.",
      modules: [
        {
          id: "1-1",
          title: "Sesi Asia, London, dan New York",
          desc: "Tiga sesi utama dan perilaku harga di masing-masingnya.",
          time: "4 menit baca",
          blocks: [
            { t: "points", items: ["Asia: umumnya lebih tenang, harga sering bergerak dalam rentang sempit.", "London: likuiditas tinggi, sering terjadi pergerakan arah pertama hari itu.", "New York: volatilitas tinggi, banyak rilis data ekonomi Amerika."] },
            { t: "note", label: "Perkiraan Waktu WIB", x: "Sesi London kira-kira dimulai sore hari WIB dan New York kira-kira malam hari WIB. Jamnya bergeser mengikuti perubahan musim di Eropa dan Amerika, jadi cek ulang secara berkala." },
            { t: "p", x: "Kenali jam kerjamu. Trader yang hanya punya waktu pagi hari sebaiknya memilih strategi yang cocok dengan karakter sesi Asia, bukan memaksakan strategi sesi New York." }
          ]
        },
        {
          id: "1-2",
          title: "Overlap dan Lonjakan Volatilitas",
          desc: "Saat dua sesi besar aktif bersamaan.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Overlap terjadi ketika dua sesi besar buka bersamaan, terutama London dan New York. Jumlah peserta pasar terbanyak ada di periode ini sehingga volatilitas dan volume biasanya tertinggi." },
            { t: "points", items: ["Gerakan lebih cepat dan range lebih lebar.", "Peluang lebih besar, tetapi stop loss yang terlalu sempit lebih mudah tersapu.", "Ukuran lot perlu disesuaikan dengan jarak stop loss yang lebih longgar."] }
          ]
        },
        {
          id: "1-3",
          title: "Waktu yang Sebaiknya Dihindari",
          desc: "Rollover, penutupan pekan, dan menit-menit rilis berita.",
          time: "4 menit baca",
          blocks: [
            { t: "points", items: ["Rollover harian: spread sering melebar sementara.", "Jumat malam menjelang penutupan: likuiditas menipis dan ada risiko gap akhir pekan.", "Beberapa menit sebelum dan sesudah berita high impact: harga bisa melonjak dua arah.", "Hari libur bank besar: volume rendah dan gerakan tidak wajar."] },
            { t: "note", label: "Prinsip", x: "Tidak ada kewajiban untuk selalu bertransaksi. Menunggu waktu yang tepat adalah bagian dari strategi." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Sesi yang biasanya paling tenang dan bergerak dalam rentang sempit adalah?", opts: ["Asia", "London", "New York", "Overlap London dan New York"], a: 0, why: "Sesi Asia umumnya lebih sepi dibanding dua sesi lainnya." },
          { q: "Kapan volatilitas biasanya paling tinggi?", opts: ["Overlap London dan New York", "Akhir pekan", "Saat rollover", "Sesi Sydney saja"], a: 0, why: "Partisipasi terbesar terjadi saat dua pusat keuangan besar aktif bersamaan." },
          { q: "Mengapa menghindari entry beberapa menit sebelum berita high impact?", opts: ["Harga bisa melonjak dua arah dan spread melebar", "Pasar pasti tutup", "Broker melarang order", "Tidak ada alasan"], a: 0, why: "Lonjakan volatilitas dan spread melebar membuat risiko slippage sangat tinggi." },
          { q: "Mengapa jam sesi dalam WIB perlu dicek berkala?", opts: ["Jamnya bergeser mengikuti perubahan musim di Eropa dan Amerika", "Pasar berganti pemilik", "Broker mengubah jam sesuka hati", "Tidak perlu dicek"], a: 0, why: "Daylight saving di Eropa dan Amerika menggeser jam buka sesi relatif terhadap WIB." }
        ]
      }
    }
  ]
});
