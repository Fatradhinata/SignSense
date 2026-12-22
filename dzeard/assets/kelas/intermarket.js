// Materi Intermarket
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "intermarket",
  name: "Intermarket",
  role: "Modul 11",
  initials: "11",
  image: "assets/images/kelas-intermarket.jpg",
  title: "Hubungan Dolar, Imbal Hasil, Emas, dan Saham",
  desc: "Membaca keterkaitan antar pasar untuk mengonfirmasi arah sebelum mengambil keputusan.",
  members: 91,
  levels: [
    {
      id: "l1",
      title: "Keterkaitan Antar Pasar",
      desc: "Dolar, imbal hasil obligasi, emas, dan sentimen risiko.",
      modules: [
        {
          id: "1-1",
          title: "Indeks Dolar (DXY) dan Pasangan Mata Uang",
          desc: "Mengapa DXY menjadi kompas untuk banyak pair.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "DXY mengukur kekuatan dolar terhadap sekeranjang mata uang utama, dengan euro sebagai porsi terbesar. Karena itu DXY biasanya bergerak berlawanan dengan EURUSD." },
            { t: "points", items: ["DXY naik: EURUSD dan GBPUSD cenderung turun, emas cenderung tertekan.", "DXY turun: EURUSD dan GBPUSD cenderung naik, emas cenderung menguat.", "Pair dengan USD di depan seperti USDJPY cenderung searah dengan DXY."] },
            { t: "note", label: "Gunakan sebagai Konfirmasi", x: "Jika analisa buy EURUSD sejalan dengan DXY yang melemah di area resistance, keyakinan setup bertambah." }
          ]
        },
        {
          id: "1-2",
          title: "Imbal Hasil Obligasi AS (US10Y)",
          desc: "Biaya uang yang memengaruhi dolar dan emas.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Imbal hasil obligasi pemerintah AS tenor 10 tahun mencerminkan ekspektasi pasar atas suku bunga dan inflasi." },
            { t: "points", items: ["Imbal hasil naik umumnya mendukung dolar dan menekan emas.", "Imbal hasil turun umumnya melemahkan dolar dan mendukung emas.", "Perubahan tajam sering terjadi setelah data inflasi dan pernyataan bank sentral."] },
            { t: "note", label: "Catatan", x: "Hubungan ini kecenderungan. Saat krisis, emas dan dolar bisa naik bersamaan karena sama-sama dicari sebagai aset aman." }
          ]
        },
        {
          id: "1-3",
          title: "Sentimen Risiko: Risk On dan Risk Off",
          desc: "Arus dana antara aset berisiko dan aset aman.",
          time: "4 menit baca",
          blocks: [
            { t: "points", items: ["Risk on: investor berani, saham naik, mata uang berisiko seperti AUD cenderung menguat.", "Risk off: investor cemas, dana pindah ke dolar, yen, franc, dan emas.", "Indeks saham utama sering dipakai sebagai pembaca suasana pasar."] },
            { t: "p", x: "Pada hari berita besar atau ketegangan global, sentimen risiko dapat mengalahkan sinyal teknikal biasa. Kenali dulu suasana pasar sebelum menyalahkan setup." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Hubungan umum antara DXY dan EURUSD adalah?", opts: ["Berlawanan arah", "Selalu searah", "Tidak ada hubungan", "Hanya terjadi di akhir pekan"], a: 0, why: "Euro adalah komponen terbesar DXY sehingga keduanya cenderung bergerak berlawanan." },
          { q: "Imbal hasil US10Y yang naik tajam umumnya?", opts: ["Menekan emas", "Mengangkat emas pasti", "Tidak memengaruhi apa pun", "Menutup pasar"], a: 0, why: "Emas tidak memberi bunga, sehingga kenaikan imbal hasil mengurangi daya tariknya." },
          { q: "Pada kondisi risk off, aset yang cenderung dicari adalah?", opts: ["Dolar, yen, dan emas", "Saham teknologi spekulatif", "Mata uang berisiko saja", "Kripto kecil"], a: 0, why: "Saat cemas, dana mengalir ke aset yang dianggap aman." },
          { q: "Intermarket paling tepat dipakai sebagai?", opts: ["Konfirmasi tambahan atas analisa", "Sinyal entry tunggal", "Pengganti stop loss", "Pengganti manajemen risiko"], a: 0, why: "Hubungan antar pasar hanya kecenderungan, jadi berfungsi memperkuat konteks, bukan memutuskan sendiri." }
        ]
      }
    }
  ]
});
