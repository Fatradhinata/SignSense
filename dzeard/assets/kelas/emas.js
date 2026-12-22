// Materi Karakter XAUUSD
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "emas",
  name: "Karakter XAUUSD",
  role: "Modul 09",
  initials: "09",
  image: "assets/images/kelas-yoga.jpg",
  title: "Memahami Emas: Penggerak, Volatilitas, dan Rencana saat News",
  desc: "Mengenali apa yang menggerakkan emas dan cara menyesuaikan risiko dengan karakter volatilnya.",
  members: 119,
  levels: [
    {
      id: "l1",
      title: "Mengenal Emas",
      desc: "Penggerak harga, karakter volatilitas, dan persiapan menghadapi rilis data.",
      modules: [
        {
          id: "1-1",
          title: "Apa yang Menggerakkan Emas",
          desc: "Hubungan emas dengan dolar, suku bunga, dan rasa aman.",
          time: "5 menit baca",
          blocks: [
            { t: "points", items: ["Dolar Amerika: emas dihargai dalam USD, sehingga dolar kuat umumnya menekan emas dan sebaliknya.", "Imbal hasil obligasi riil: emas tidak memberi bunga, jadi saat imbal hasil naik emas cenderung kurang menarik.", "Inflasi dan ekspektasi suku bunga: kabar yang mengubah ekspektasi kebijakan bank sentral sering menggeser emas.", "Ketidakpastian global: emas sering dicari sebagai aset aman saat pasar cemas."] },
            { t: "note", label: "Korelasi Bukan Kepastian", x: "Hubungan ini hanya kecenderungan. Ada periode ketika emas dan dolar naik bersamaan, jadi gunakan korelasi sebagai konteks, bukan sinyal." }
          ]
        },
        {
          id: "1-2",
          title: "Volatilitas dan Ukuran Stop Loss",
          desc: "Emas bergerak lebih lebar dari pasangan mata uang biasa.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Emas memiliki rentang harian yang lebar. Stop loss yang terlalu sempit akan sering tersapu sebelum harga bergerak sesuai analisa." },
            { t: "points", items: ["Letakkan stop loss di balik struktur, bukan di jarak acak.", "Jarak stop loss yang lebih lebar harus diimbangi ukuran lot yang lebih kecil.", "Hitung lot dengan kalkulator di halaman Tools sebelum membuka posisi."] },
            { t: "note", label: "Contoh", x: "Risiko 2 persen dari akun 1000 USD adalah 20 USD. Jika stop loss 5 USD per ounce pada 1 lot berisiko 500 USD, maka lot harus diturunkan jauh sampai risikonya sesuai batas." }
          ]
        },
        {
          id: "1-3",
          title: "Rencana Menghadapi Rilis Berita",
          desc: "NFP, CPI, dan FOMC adalah momen terbesar untuk emas.",
          time: "5 menit baca",
          blocks: [
            { t: "points", items: ["Cek kalender News sebelum sesi dimulai dan tandai rilis berdampak tinggi.", "Hindari membuka posisi baru tepat sebelum rilis.", "Tunggu candle pertama setelah rilis close sebelum mengambil keputusan.", "Jika sudah punya posisi, kecilkan risiko atau geser stop loss sebelum rilis."] },
            { t: "p", x: "Pada detik-detik awal rilis, spread melebar dan harga sering bergerak dua arah dengan cepat. Entry di momen ini lebih mirip menebak daripada menganalisa." },
            { t: "note", label: "Disiplin", x: "Tidak ikut bertransaksi saat rilis berita besar bukan berarti kehilangan peluang. Itu cara menjaga akun tetap hidup." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Secara umum, dolar Amerika yang menguat cenderung membuat emas?", opts: ["Tertekan", "Selalu naik", "Tidak terpengaruh", "Dihentikan perdagangannya"], a: 0, why: "Emas dihargai dalam USD, sehingga dolar kuat umumnya menekan harganya." },
          { q: "Jika stop loss lebih lebar karena volatilitas emas, penyesuaian yang benar adalah?", opts: ["Memperkecil ukuran lot", "Memperbesar lot", "Menghapus stop loss", "Menambah leverage"], a: 0, why: "Risiko dalam uang harus tetap sama, jadi lot harus diturunkan saat jarak stop loss melebar." },
          { q: "Tindakan paling aman tepat sebelum rilis NFP adalah?", opts: ["Tidak membuka posisi baru", "Membuka posisi besar", "Menghapus stop loss", "Menambah leverage"], a: 0, why: "Volatilitas dan spread melonjak, sehingga posisi baru tepat sebelum rilis sangat berisiko." },
          { q: "Mengapa korelasi emas dan dolar tidak boleh dipakai sebagai sinyal tunggal?", opts: ["Hubungannya hanya kecenderungan dan bisa menyimpang", "Karena emas tidak dipengaruhi apa pun", "Karena dolar tidak bergerak", "Karena sudah dilarang"], a: 0, why: "Ada periode ketika keduanya bergerak searah, jadi korelasi hanya konteks tambahan." }
        ]
      }
    }
  ]
});
