// Kelas Dzeard: SMC dan Struktur Pasar
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "dzeard",
  name: "Struktur Pasar",
  role: "Modul 01",
  initials: "01",
  image: "assets/images/kelas-dzeard.jpg",
  title: "SMC dan Struktur Pasar",
  desc: "Membaca arah pasar dari struktur harga, likuiditas, dan zona reaksi, lalu menyusunnya menjadi setup yang rapi dan terukur.",
  members: 142,
  levels: [
    {
      id: "l1",
      title: "Daily Bias dan Market Structure",
      desc: "Materi inti dari video Dzeard: membaca OHLC, PDH/PDL untuk bias harian, serta Valid High, Valid Low, BMS, dan MSS.",
      modules: [
        {
          id: "1-1",
          title: "Daily Bias: OHLC, OLHC, PDH, dan PDL",
          desc: "Menentukan arah satu candle daily berikutnya dari break body atau sweep ekor.",
          time: "13 mnt video",
          videoId: "jAnjgmKaRrg",
          videoTitle: "Daily Bias, PDH dan PDL - Dzeard",
          blocks: [
            { t: "p", x: "Sebelum masuk ke timeframe kecil, langkah pertama adalah membaca arah candle daily berikutnya. Di kelas Dzeard, fondasi ini dimulai dari memahami bentuk candle OHLC dan OLHC serta titik PDH dan PDL." },
            { t: "h", x: "OHLC dan OLHC" },
            { t: "points", items: ["OLHC (Open, Low, High, Close): pola candle bullish. Harga membuka, turun membentuk low, naik membentuk high, lalu close di area atas.", "OHLC (Open, High, Low, Close): pola candle bearish. Harga membuka, naik membentuk high, turun membentuk low, lalu close di area bawah."] },
            { t: "h", x: "PDH dan PDL (Hanya di Timeframe Daily)" },
            { t: "points", items: ["PDH (Point Daily High): harga tertinggi dari satu candle daily yang sudah close.", "PDL (Point Daily Low): harga terendah dari satu candle daily yang sudah close.", "Baik candle bullish maupun bearish, PDH selalu berada di atas dan PDL selalu berada di bawah."] },
            { t: "h", x: "Aturan Utama Daily Bias: Break Body vs Sweep" },
            { t: "points", items: ["Break body PDH: jika candle hari ini menutup body di atas PDH kemarin, bias besok cenderung lanjut naik (mencari peluang buy).", "Break body PDL: jika candle hari ini menutup body di bawah PDL kemarin, bias besok cenderung lanjut turun (mencari peluang sell).", "Sweep ekor di PDH: jika harga hanya menyapu PDH dengan ekor lalu close di bawahnya (candle bearish), besok berpotensi berbalik turun menuju PDL.", "Sweep ekor di PDL: jika harga hanya menyapu PDL dengan ekor lalu close di atasnya (candle bullish), besok berpotensi berbalik naik menuju PDH."] },
            { t: "note", label: "Inti Materi", x: "Kuncinya ada di close body atau tidak. Break body menandakan kelanjutan tren, sedangkan sweep ekor menandakan kemungkinan reversal. Gunakan bias daily ini sebagai panduan saat mencari konfirmasi entry di lower timeframe." }
          ]
        },
        {
          id: "1-2",
          title: "Market Structure: Valid High, Valid Low, dan BMS",
          desc: "Memahami struktur tren naik dan turun agar tidak salah membaca arah pasar.",
          time: "14 mnt video",
          videoId: "ZwTAirznzGU",
          videoTitle: "Market Structure (VH, VL, BMS, MSS) - Dzeard",
          blocks: [
            { t: "p", x: "Setelah paham bias harian, fondasi terpenting berikutnya sebelum membahas POI adalah Market Structure. Tanpa struktur yang benar, kamu akan kesulitan membedakan tren sehat dari koreksi biasa." },
            { t: "h", x: "Empat Istilah Dasar" },
            { t: "points", items: ["VL (Valid Low): titik terendah pada uptrend yang berfungsi menolak harga agar tidak turun lebih jauh dan mendorong harga lanjut naik.", "VH (Valid High): titik tertinggi pada downtrend yang berfungsi menolak harga agar tidak naik lebih jauh dan mendorong harga lanjut turun.", "BMS (Break Market Structure): penembusan searah tren yang menjadi bukti bahwa tren masih berlanjut.", "MSS (Market Structure Shift): penembusan titik VL atau VH oleh body candle yang menandakan awal perubahan tren."] },
            { t: "h", x: "Ciri Uptrend dan Downtrend" },
            { t: "points", items: ["Pada uptrend: harga selalu membentuk VL di bawah lalu menembus ke atas mencetak BMS. Selama VL tidak ditembus, tren tetap naik.", "Pada downtrend: harga selalu membentuk VH di atas lalu menembus ke bawah mencetak BMS. Selama VH tidak ditembus, tren tetap turun."] },
            { t: "note", label: "Area Open Posisi", x: "Saat downtrend, area penolakan tempat mencari sell berada di sekitar VH. Saat uptrend, area penolakan tempat mencari buy berada di sekitar VL." }
          ]
        },
        {
          id: "1-3",
          title: "Market Structure Shift (MSS) dan Pergeseran Range",
          desc: "Kapan tren berubah arah dan cara memindahkan batas valid low atau valid high.",
          time: "5 mnt baca",
          videoId: "ZwTAirznzGU",
          videoStart: 288,
          videoTitle: "Bagian MSS dan Contoh Chart - Dzeard",
          blocks: [
            { t: "p", x: "Video di atas dimulai tepat pada bagian penjelasan MSS. Market Structure Shift adalah momen ketika struktur yang sebelumnya Valid High atau Valid Low ditembus oleh body candle." },
            { t: "h", x: "Perubahan dari Downtrend ke Uptrend" },
            { t: "points", items: ["Awalnya harga mencetak VH dan BMS ke bawah.", "Ketika harga tiba-tiba menembus VH terakhir dengan body candle, titik tersebut berubah fungsi menjadi MSS.", "Titik low yang sebelumnya terlihat seperti BMS kini berubah menjadi Valid Low (VL) yang menopang kenaikan baru.", "Setelah retrace, fokus berubah menjadi mencari buy menuju BMS baru di atas."] },
            { t: "h", x: "Perubahan dari Uptrend ke Downtrend" },
            { t: "points", items: ["Awalnya harga mencetak VL dan BMS ke atas.", "Ketika harga menembus VL terakhir dengan body candle, titik tersebut berubah menjadi MSS.", "Titik high di atas berubah fungsi menjadi Valid High (VH) yang menahan kenaikan dan mendorong harga turun.", "Setelah retrace, fokus berubah menjadi mencari sell menuju BMS baru di bawah."] },
            { t: "note", label: "Latihan Wajib", x: "Pilih satu pair dan satu timeframe saja. Latih menandai VH, VL, BMS, dan MSS langsung di chart sampai mata terbiasa membedakan arah tren tanpa ragu." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Pola OLHC (Open, Low, High, Close) menggambarkan candle?", opts: ["Bullish yang close di area atas", "Bearish yang close di area bawah", "Doji tanpa arah", "Ranging mendatar"], a: 0, why: "OLHC adalah candle bullish: harga open, membentuk low, naik membuat high, lalu close di area atas." },
          { q: "Jika candle hari Selasa hanya menyapu PDH hari Senin dengan ekor lalu close bearish di bawah PDH, indikasi untuk hari Rabu adalah?", opts: ["Pasti lanjut naik menembus semua high", "Berpotensi berbalik turun menuju PDL (sell moment)", "Pasar berhenti bergerak", "Tidak ada pengaruh sama sekali"], a: 1, why: "Sweep ekor tanpa break body menunjukkan kegagalan menembus PDH, sehingga bias berpotensi berbalik mencari PDL." },
          { q: "Pada kondisi downtrend, apa fungsi dari Valid High (VH)?", opts: ["Menahan harga naik dan mendorong harga kembali turun", "Menjadi target utama untuk buy", "Menandakan pasar sedang ranging", "Menggantikan posisi candle daily"], a: 0, why: "Selama downtrend valid, VH berfungsi menolak harga agar tidak tembus ke atas dan menjaga struktur tetap turun." },
          { q: "Apa yang terjadi jika harga pada uptrend menembus Valid Low (VL) dengan body candle?", opts: ["Tren naik semakin kuat", "Terbentuk BMS ke atas", "Terjadi MSS sebagai tanda awal perubahan tren menjadi turun", "PDH dan PDL hilang"], a: 2, why: "Penembusan VL oleh body candle saat uptrend adalah Market Structure Shift (MSS), sinyal awal perubahan arah ke downtrend." }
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
