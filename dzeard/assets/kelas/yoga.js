// Kelas Yoga: Fundamental dan Pembacaan News
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "yoga",
  name: "Yoga",
  role: "Mentor Under-IB",
  initials: "YG",
  image: "assets/images/kelas-yoga.jpg",
  title: "Fundamental dan Pembacaan News",
  desc: "Memahami suku bunga, inflasi, tenaga kerja, dan hubungan antarpasar agar kamu tahu alasan di balik pergerakan harga.",
  members: 84,
  levels: [
    {
      id: "l1",
      title: "Dasar Makro dan Kebijakan",
      desc: "Bahasa The Fed, inflasi, dan data tenaga kerja.",
      modules: [
        {
          id: "1-1",
          title: "Suku Bunga dan Nada The Fed",
          desc: "Mengapa nada pernyataan sering lebih penting dari angkanya.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Suku bunga acuan The Fed memengaruhi harga uang di seluruh dunia. Pasar bereaksi bukan hanya pada angkanya, tetapi pada arah yang diperkirakan ke depan." },
            { t: "h", x: "Hawkish dan dovish" },
            { t: "points", items: ["Hawkish: condong menahan atau menaikkan bunga, cenderung menguatkan USD dan menekan emas.", "Dovish: condong memangkas bunga, cenderung melemahkan USD dan mendukung emas."] },
            { t: "note", label: "Fokus baca", x: "Bandingkan bahasa pernyataan terbaru dengan rapat sebelumnya, termasuk proyeksi Dot Plot. Perubahan nada sering lebih menggerakkan pasar daripada keputusan bunganya sendiri." }
          ]
        },
        {
          id: "1-2",
          title: "Inflasi: CPI dan Core PCE",
          desc: "Membaca data harga dan kaitannya dengan arah bunga.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "CPI mengukur perubahan harga barang dan jasa konsumen. Versi core menghapus komponen yang paling bergejolak seperti makanan dan energi, sehingga lebih mencerminkan tren." },
            { t: "points", items: ["Actual di atas forecast: bunga tinggi diperkirakan bertahan lebih lama, USD cenderung menguat.", "Actual di bawah forecast: ruang pemangkasan bunga terbuka, emas cenderung terdukung."] },
            { t: "note", label: "Catatan", x: "Core PCE adalah ukuran inflasi yang paling diperhatikan The Fed. Rilisnya sering menjadi penggerak besar menjelang rapat FOMC." }
          ]
        },
        {
          id: "1-3",
          title: "Tenaga Kerja: NFP dan Upah",
          desc: "Komponen yang dibaca bersamaan saat rilis NFP.",
          time: "5 menit baca",
          blocks: [
            { t: "p", x: "Non-Farm Payrolls dirilis pada Jumat pertama setiap bulan. Pasar membaca beberapa komponen sekaligus, bukan hanya angka utamanya." },
            { t: "points", items: ["Angka NFP utama dibanding forecast.", "Revisi data bulan sebelumnya.", "Tingkat pengangguran.", "Average Hourly Earnings sebagai petunjuk tekanan inflasi dari upah."] },
            { t: "note", label: "Unemployment Claims", x: "Klaim pengangguran yang lebih tinggi dari forecast berarti pasar tenaga kerja melemah dan umumnya dibaca negatif untuk USD." },
            { t: "p", x: "Candle pertama setelah NFP penuh spread lebar. Tunggu struktur kembali rapi sebelum menilai arah." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Nada hawkish dari The Fed biasanya mendorong?", opts: ["USD cenderung menguat dan emas tertekan", "USD melemah dan emas naik", "Tidak ada dampak sama sekali", "Semua saham pasti naik"], a: 0, why: "Hawkish berarti bunga tinggi bertahan, yang mendukung USD dan menekan emas." },
          { q: "Core CPI dirilis lebih rendah dari forecast. Respon awal yang umum?", opts: ["Ekspektasi pemangkasan bunga naik dan emas terdukung", "USD menguat tajam", "Yield obligasi melonjak", "Tidak ada reaksi pasar"], a: 0, why: "Inflasi melandai membuka ruang The Fed lebih dovish, yang mendukung emas." },
          { q: "Selain angka utama, komponen NFP yang ikut dibaca adalah?", opts: ["Average Hourly Earnings dan tingkat pengangguran", "Harga minyak mingguan", "Jumlah pengikut media sosial", "Volume saham Eropa"], a: 0, why: "Upah dan pengangguran menentukan apakah data tenaga kerja benar-benar kuat." },
          { q: "Unemployment Claims lebih tinggi dari forecast umumnya dibaca sebagai?", opts: ["Positif untuk USD", "Negatif untuk USD karena tenaga kerja melemah", "Tidak relevan sama sekali", "Selalu menguntungkan emas"], a: 1, why: "Klaim naik berarti lebih banyak orang kehilangan pekerjaan, sinyal pelemahan ekonomi." }
        ]
      }
    },
    {
      id: "l2",
      title: "Intermarket dan Eksekusi News",
      desc: "Menghubungkan yield, dolar, dan emas, lalu bersikap saat berita besar.",
      modules: [
        {
          id: "2-1",
          title: "DXY, US10Y dan Emas",
          desc: "Kompas makro di balik pergerakan XAUUSD.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Emas tidak memberi bunga. Saat imbal hasil obligasi riil naik, biaya peluang memegang emas ikut naik sehingga emas sering tertekan." },
            { t: "points", items: ["US10Y naik dan DXY menguat: tekanan pada emas.", "US10Y turun dan DXY melemah: dukungan untuk emas.", "Divergensi, misalnya emas tetap kuat saat DXY menembus high baru, bisa menandakan permintaan safe haven."] },
            { t: "note", label: "Cara pakai", x: "Cek US10Y dan DXY di halaman Chart sebelum sesi London dan New York sebagai kompas arah besar." }
          ]
        },
        {
          id: "2-2",
          title: "Kalender Ekonomi dan Impact",
          desc: "Memilah rilis yang penting dari yang bisa diabaikan.",
          time: "3 menit baca",
          blocks: [
            { t: "p", x: "Halaman News menampilkan jadwal rilis dengan tiga tingkat impact yang ditandai 3 bar sinyal." },
            { t: "points", items: ["High: NFP, CPI, FOMC, GDP. Berpotensi menggerakkan pasar dengan kuat.", "Medium: data pendukung seperti PMI dan penjualan ritel.", "Low: rilis kecil yang jarang mengubah arah."] },
            { t: "note", label: "Kebiasaan baik", x: "Setiap pagi, catat dua atau tiga rilis High Impact hari itu dan tentukan jam yang dihindari untuk entry baru." }
          ]
        },
        {
          id: "2-3",
          title: "Protokol Saat Rilis Berita",
          desc: "Langkah praktis agar tidak terjebak spike dua arah.",
          time: "4 menit baca",
          blocks: [
            { t: "points", ordered: true, items: ["Sebelum rilis, siapkan dua skenario: data kuat dan data lemah.", "Pangkas risiko per transaksi hingga setengah dari normal, atau tidak entry sama sekali.", "Saat rilis, jangan entry di candle pertama karena spread melebar.", "Setelah 5 sampai 15 menit, tunggu struktur kembali rapi baru evaluasi setup."] },
            { t: "note", label: "Prinsip", x: "Bertahan di hari berita besar lebih penting daripada mengejar satu candle panjang." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Saat yield riil US10Y naik tajam, emas sering tertekan karena?", opts: ["Biaya peluang memegang emas meningkat", "Emas mendapat kupon lebih besar", "Emas menjadi lebih langka", "DXY otomatis turun"], a: 0, why: "Emas tidak memberi bunga, jadi imbal hasil obligasi yang naik membuatnya kurang menarik." },
          { q: "Label impact High pada kalender ekonomi umumnya untuk?", opts: ["Rilis seperti NFP, CPI, dan FOMC", "Libur bank lokal", "Stok minyak mingguan yang kecil", "Pidato opsional pejabat daerah"], a: 0, why: "High impact dipakai untuk data yang berpotensi menggerakkan pasar secara kuat." },
          { q: "Sikap paling aman saat rilis High Impact menurut kelas ini?", opts: ["Entry besar di detik pertama", "Siapkan dua skenario dan tunggu spread normal", "Menambah lot agar cepat untung", "Menghapus stop loss"], a: 1, why: "Spread melebar dan gerakan dua arah membuat detik pertama berisiko tinggi." },
          { q: "Emas menolak turun saat DXY menembus high baru. Kondisi ini disebut?", opts: ["Divergensi, bisa tanda permintaan safe haven", "Konvergensi biasa", "Likuidasi", "Spread melebar"], a: 0, why: "Divergensi antara dua pasar yang biasanya berlawanan arah memberi petunjuk tambahan." }
        ]
      }
    }
  ]
});
