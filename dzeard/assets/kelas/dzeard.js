// Kelas Dzeard: SMC dan Struktur Pasar
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "dzeard",
  name: "Dzeard",
  role: "Founder",
  initials: "DZ",
  image: "assets/images/kelas-dzeard.jpg",
  title: "SMC dan Struktur Pasar",
  desc: "Membaca arah pasar dari struktur harga, likuiditas, dan zona reaksi, lalu menyusunnya menjadi setup yang rapi dan terukur.",
  members: 142,
  levels: [
    {
      id: "l1",
      title: "Fondasi Struktur Pasar",
      desc: "Membaca tren, penembusan, dan posisi harga dalam rentang.",
      modules: [
        {
          id: "1-1",
          title: "Swing Point dan Tren Dasar",
          desc: "Cara membaca arah pasar dari titik balik harga.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Pasar bergerak dalam gelombang naik dan turun. Titik puncak dan lembah dari gelombang itu disebut swing high dan swing low. Dari urutan titik inilah arah tren dibaca, bukan dari perasaan atau warna candle terakhir." },
            { t: "h", x: "Tiga kondisi pasar" },
            { t: "points", items: ["Uptrend: Higher High dan Higher Low yang berurutan.", "Downtrend: Lower High dan Lower Low yang berurutan.", "Ranging: swing bergerak mendatar tanpa arah yang jelas."] },
            { t: "note", label: "Contoh XAUUSD", x: "Pada H4, emas membuat low di 4000, naik ke high 4100, koreksi ke 4050, lalu naik lagi ke 4150. Low 4050 lebih tinggi dari 4000 dan high 4150 lebih tinggi dari 4100, jadi struktur masih uptrend." },
            { t: "p", x: "Tandai swing point di timeframe besar lebih dulu sebelum mencari entry di timeframe kecil." }
          ]
        },
        {
          id: "1-2",
          title: "BOS dan CHoCH",
          desc: "Membedakan kelanjutan tren dari awal pembalikan.",
          time: "5 menit baca",
          blocks: [
            { t: "p", x: "Setelah tren terbaca, pertanyaan berikutnya: apakah tren masih berlanjut atau mulai berbalik. Dua istilah menjawabnya." },
            { t: "h", x: "Break of Structure (BOS)" },
            { t: "p", x: "BOS terjadi saat harga menutup body candle melewati swing point searah tren. Pada uptrend, body close di atas swing high terakhir adalah BOS dan menandakan tren berlanjut." },
            { t: "h", x: "Change of Character (CHoCH)" },
            { t: "p", x: "CHoCH terjadi saat harga menembus swing point yang berlawanan dengan tren. Pada uptrend, body close di bawah Higher Low terakhir adalah CHoCH, tanda awal kemungkinan pembalikan." },
            { t: "note", label: "Penting", x: "Gunakan body close, bukan sumbu. Sumbu yang menembus lalu kembali biasanya hanya penyapuan likuiditas, bukan penembusan yang valid." }
          ]
        },
        {
          id: "1-3",
          title: "Premium dan Discount",
          desc: "Memfilter area entry berdasarkan posisi harga dalam rentang.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Rentang antara swing low dan swing high bisa dibagi dua di titik 50%, yang disebut equilibrium. Di atasnya zona premium, di bawahnya zona discount." },
            { t: "points", items: ["Pada tren naik, cari peluang buy di zona discount.", "Pada tren turun, cari peluang sell di zona premium.", "Hindari buy di premium dan sell di discount, karena harga sudah relatif mahal atau murah terhadap rentangnya."] },
            { t: "note", label: "Contoh XAUUSD", x: "Rentang 4000 sampai 4200 punya equilibrium di 4100. Harga 4060 berada di discount, harga 4170 berada di premium." },
            { t: "p", x: "Zona ini bukan sinyal. Ia hanya filter agar kamu tidak mengejar harga di area yang tidak menguntungkan." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Pada tren naik, pola swing point yang terbentuk adalah?", opts: ["Higher High dan Higher Low", "Lower High dan Lower Low", "High dan Low sama datar", "Higher High dan Lower Low"], a: 0, why: "Tren naik ditandai Higher High dan Higher Low yang berurutan." },
          { q: "Pada uptrend, body candle menutup di atas swing high terakhir. Itu disebut?", opts: ["CHoCH karena tren berbalik", "BOS yang menandakan tren berlanjut", "Zona premium", "Ranging yang valid"], a: 1, why: "Penembusan searah tren dengan body close adalah BOS, tanda kelanjutan." },
          { q: "CHoCH bullish pada tren turun terjadi saat?", opts: ["Harga membuat Lower Low baru", "Harga menutup body di atas Lower High terakhir", "Harga hanya menyentuh Lower High dengan sumbu", "Harga berhenti bergerak"], a: 1, why: "CHoCH butuh body close melewati swing point yang berlawanan dengan tren." },
          { q: "Rentang 4000 sampai 4200 punya equilibrium 4100. Pada tren naik, area yang dicari untuk buy adalah?", opts: ["Premium di atas 4100", "Discount di bawah 4100", "Tepat di 4200", "Semua area sama saja"], a: 1, why: "Pada tren naik, peluang buy dicari di zona discount agar entry tidak mengejar harga." }
        ]
      }
    },
    {
      id: "l2",
      title: "Likuiditas dan Zona Reaksi",
      desc: "Memahami penyapuan likuiditas, order block, dan FVG sebagai bahan setup.",
      modules: [
        {
          id: "2-1",
          title: "Liquidity Sweep",
          desc: "Mengapa harga sering mengambil stop loss lebih dulu.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Stop loss trader ritel menumpuk di bawah equal lows dan di atas equal highs. Area ini disebut likuiditas karena banyak order menunggu di sana." },
            { t: "p", x: "Liquidity sweep terjadi ketika harga menembus area tersebut sebentar untuk mengambil order, lalu berbalik arah." },
            { t: "points", items: ["Equal lows menyimpan sell side liquidity.", "Equal highs menyimpan buy side liquidity.", "Sweep yang disusul body close kembali ke dalam rentang lebih bermakna daripada sekadar sumbu."] },
            { t: "note", label: "Ingat", x: "Sweep saja bukan alasan entry. Tunggu konfirmasi struktur setelahnya." }
          ]
        },
        {
          id: "2-2",
          title: "Order Block dan Fair Value Gap",
          desc: "Dua zona reaksi yang sering diuji ulang oleh harga.",
          time: "5 menit baca",
          blocks: [
            { t: "h", x: "Order Block" },
            { t: "p", x: "Order block adalah candle terakhir berlawanan arah sebelum pergerakan impulsif yang mematahkan struktur. Area ini sering diuji ulang oleh harga." },
            { t: "h", x: "Fair Value Gap" },
            { t: "p", x: "FVG adalah celah antara sumbu candle pertama dan sumbu candle ketiga dalam tiga candle berurutan yang bergerak kuat. Harga sering kembali mengisi sebagian celah ini." },
            { t: "note", label: "Kualitas zona", x: "Zona lebih valid jika ada likuiditas yang disapu sebelumnya, ada pergerakan impulsif setelahnya, dan posisinya di discount atau premium yang sesuai arah." }
          ]
        },
        {
          id: "2-3",
          title: "Menyusun Setup dengan Konfirmasi",
          desc: "Merangkai semua konsep menjadi urutan keputusan.",
          time: "5 menit baca",
          blocks: [
            { t: "p", x: "Setup yang rapi adalah urutan langkah, bukan satu pola tunggal." },
            { t: "points", ordered: true, items: ["Tentukan bias dari H4: tren dan zona premium atau discount.", "Tunggu sweep likuiditas di area yang relevan.", "Cari konfirmasi MSS atau CHoCH di M15 atau M5.", "Entry di order block atau FVG, stop loss di balik swing sweep.", "Pastikan Risk:Reward minimal 1:2 sebelum order."] },
            { t: "note", label: "Disiplin", x: "Jika satu langkah tidak terpenuhi, tidak ada trade. Tidak entry juga merupakan keputusan yang benar." },
            { t: "p", x: "Hitung ukuran lot di halaman Tools sebelum menekan tombol entry." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Equal lows biasanya menjadi tempat berkumpulnya?", opts: ["Sell side liquidity berupa stop loss trader buy", "Buy side liquidity", "Fair value gap", "Order block bullish"], a: 0, why: "Stop loss trader buy menumpuk di bawah equal lows, itulah sell side liquidity." },
          { q: "Setelah sweep di bawah equal lows, konfirmasi terpenting sebelum buy adalah?", opts: ["Langsung entry saat sumbu menyentuh", "Candle impulsif yang mematahkan struktur minor (MSS)", "Menunggu berita apa pun", "Menambah ukuran lot"], a: 1, why: "Sweep belum cukup. Konfirmasi MSS menunjukkan pembeli benar-benar mengambil alih." },
          { q: "Fair Value Gap terbentuk dari?", opts: ["Tiga candle berurutan yang menyisakan celah antara sumbu candle pertama dan ketiga", "Dua candle berwarna sama", "Satu candle doji", "Gap pembukaan akhir pekan saja"], a: 0, why: "FVG adalah celah yang tertinggal saat candle kedua bergerak sangat kuat." },
          { q: "Rasio Risk:Reward minimum sebelum order menurut kelas ini?", opts: ["1:0.5", "1:1", "1:2", "Tidak perlu dihitung"], a: 2, why: "Minimal 1:2 membuat satu kemenangan menutup dua kekalahan." }
        ]
      }
    }
  ]
});
