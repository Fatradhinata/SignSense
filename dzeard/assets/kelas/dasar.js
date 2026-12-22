// Materi Dasar Forex dan Emas
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "dasar",
  name: "Dasar Forex dan Emas",
  role: "Modul 00",
  initials: "00",
  image: "assets/images/kelas-04.jpg",
  title: "Mulai dari Nol: Istilah dan Cara Kerja Pasar",
  desc: "Pondasi wajib sebelum belajar analisa: pasangan mata uang, pip, lot, spread, leverage, dan margin.",
  members: 211,
  levels: [
    {
      id: "l1",
      title: "Istilah dan Mekanisme Dasar",
      desc: "Memahami bahasa yang dipakai setiap trader sebelum membuka chart.",
      modules: [
        {
          id: "1-1",
          title: "Apa Itu Forex dan XAUUSD",
          desc: "Cara kerja pasangan mata uang dan emas di pasar spot.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Forex adalah pasar tempat mata uang diperdagangkan secara berpasangan. Kamu tidak membeli satu mata uang saja, melainkan membeli satu mata uang sambil menjual yang lain." },
            { t: "h", x: "Base dan Quote" },
            { t: "points", items: ["Pada EURUSD, EUR adalah base dan USD adalah quote.", "Harga EURUSD 1.1000 artinya 1 EUR bernilai 1.1000 USD.", "Buy EURUSD berarti kamu bertaruh EUR menguat terhadap USD."] },
            { t: "h", x: "XAUUSD" },
            { t: "p", x: "XAUUSD adalah harga satu ounce emas dalam dolar Amerika. Karena dihitung dalam USD, pergerakan emas sangat dipengaruhi kekuatan dolar dan ekspektasi suku bunga." },
            { t: "note", label: "Jam Pasar", x: "Pasar forex berjalan sekitar 24 jam dari Senin sampai Jumat karena berpindah antar sesi Sydney, Tokyo, London, dan New York. Akhir pekan pasar tutup." }
          ]
        },
        {
          id: "1-2",
          title: "Pip, Lot, Spread, dan Leverage",
          desc: "Empat istilah yang menentukan untung rugi setiap posisi.",
          time: "5 menit baca",
          blocks: [
            { t: "points", items: ["Pip: satuan pergerakan harga terkecil yang lazim dipakai. Nilainya berbeda tiap instrumen, jadi cek spesifikasi kontrak di broker.", "Lot: ukuran posisi. Satu lot standar pada forex setara 100.000 unit mata uang base.", "Spread: selisih harga beli dan jual. Ini biaya yang langsung kamu bayar saat membuka posisi.", "Leverage: pengali kekuatan posisi. Ia memperbesar untung dan rugi sama besarnya."] },
            { t: "note", label: "Contoh XAUUSD", x: "Pada kebanyakan broker, 1 lot emas setara 100 ounce. Jika harga bergerak 1 USD, profit atau rugi posisi 1 lot sekitar 100 USD. Selalu cek ukuran kontrak di akunmu." },
            { t: "p", x: "Leverage tinggi bukan alasan memakai lot besar. Ukuran lot harus ditentukan dari batas risiko, bukan dari seberapa besar akun mengizinkan." }
          ]
        },
        {
          id: "1-3",
          title: "Margin, Equity, dan Stop Out",
          desc: "Mengapa akun bisa tertutup paksa walau stop loss belum kena.",
          time: "4 menit baca",
          blocks: [
            { t: "points", items: ["Balance: saldo akun tanpa menghitung posisi yang masih terbuka.", "Equity: balance ditambah atau dikurangi floating profit dan loss.", "Margin: dana yang dikunci broker sebagai jaminan posisi terbuka.", "Free margin: equity dikurangi margin yang terpakai.", "Margin level: equity dibagi margin dikali 100 persen."] },
            { t: "p", x: "Jika margin level turun sampai batas stop out yang ditetapkan broker, posisi akan ditutup otomatis, biasanya dimulai dari posisi yang paling merugi." },
            { t: "note", label: "Kebiasaan Aman", x: "Jangan pernah memakai seluruh free margin. Sisakan ruang agar floating loss tidak langsung mendorong akun ke stop out." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Pada pasangan GBPUSD, mata uang base adalah?", opts: ["GBP", "USD", "Keduanya", "Tidak ada"], a: 0, why: "Mata uang yang ditulis pertama adalah base, yaitu GBP." },
          { q: "Spread adalah?", opts: ["Selisih harga beli dan harga jual", "Keuntungan harian", "Batas margin", "Jam buka pasar"], a: 0, why: "Spread adalah selisih bid dan ask yang menjadi biaya masuk posisi." },
          { q: "Leverage tinggi sebaiknya dipakai untuk?", opts: ["Memperbesar lot sebanyak mungkin", "Efisiensi margin, bukan menaikkan risiko", "Menghapus stop loss", "Menghindari spread"], a: 1, why: "Leverage memperbesar untung dan rugi. Ukuran lot tetap dihitung dari batas risiko." },
          { q: "Apa yang terjadi saat margin level menyentuh batas stop out?", opts: ["Broker menambah saldo", "Posisi ditutup otomatis", "Spread jadi nol", "Akun dibekukan permanen"], a: 1, why: "Pada batas stop out, broker menutup posisi secara otomatis untuk melindungi margin." }
        ]
      }
    }
  ]
});
