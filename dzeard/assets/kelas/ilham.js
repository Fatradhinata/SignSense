// Kelas Ilham: Manajemen Risiko dan Kalkulasi Lot
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "ilham",
  name: "Manajemen Risiko",
  role: "Modul 03",
  initials: "03",
  image: "assets/images/kelas-ilham.jpg",
  title: "Manajemen Risiko dan Kalkulasi Lot",
  desc: "Menentukan ukuran posisi dari batas rugi, memahami risk reward, dan menjaga akun tetap hidup saat pasar tidak sesuai harapan.",
  members: 63,
  levels: [
    {
      id: "l1",
      title: "Menghitung Risiko dan Lot",
      desc: "Dari persentase risiko sampai ukuran lot yang tepat.",
      modules: [
        {
          id: "1-1",
          title: "Risiko per Transaksi",
          desc: "Berapa persen modal yang pantas dipertaruhkan.",
          time: "3 menit baca",
          blocks: [
            { t: "p", x: "Risiko per transaksi adalah persentase modal yang rela hilang jika stop loss tersentuh. Bukan target profit, bukan perasaan yakin." },
            { t: "points", items: ["Pemula: 0.5% sampai 1%.", "Batas atas yang masih wajar: 2%.", "Di atas 3%, beberapa loss beruntun sudah merusak akun."] },
            { t: "note", label: "Contoh", x: "Modal 1.000 dolar dengan risiko 2% berarti batas rugi 20 dolar per transaksi. Loss lima kali beruntun menghabiskan sekitar 10% modal, masih bisa dipulihkan." }
          ]
        },
        {
          id: "1-2",
          title: "Menghitung Lot dari Stop Loss",
          desc: "Rumus ukuran lot dan jebakan kuotasi 2 vs 3 desimal.",
          time: "5 menit baca",
          blocks: [
            { t: "p", x: "Ukuran lot dihitung dari jarak stop loss, bukan ditebak." },
            { t: "note", label: "Rumus", x: "Lot = batas rugi dalam dolar dibagi (jarak SL dalam pip dikali nilai per pip untuk 1 lot)." },
            { t: "note", label: "Contoh XAUUSD 2 desimal", x: "Batas rugi 20 dolar, SL 200 pip, nilai 10 dolar per pip untuk 1 lot. Lot = 20 / (200 x 10) = 0.01." },
            { t: "p", x: "Pada broker dengan kuotasi 3 desimal, satu poin terakhir bernilai 1 dolar per lot, bukan 10 dolar. Menyalin angka pip tanpa menyesuaikan kuotasi bisa membuat ukuran lot meleset sepuluh kali lipat. Gunakan kalkulator di halaman Tools dan pilih mode desimal yang sama dengan MetaTrader kamu." }
          ]
        },
        {
          id: "1-3",
          title: "Risk Reward dan Win Rate",
          desc: "Mengapa kamu tidak perlu benar terus untuk tetap untung.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Risk Reward membandingkan potensi rugi dengan potensi untung. Dengan RR 1:2, satu kemenangan menutup dua kekalahan." },
            { t: "note", label: "Hitungan sederhana", x: "Dalam 10 transaksi dengan RR 1:2 dan win rate 40%: 4 menang menghasilkan 8R, 6 kalah menghasilkan minus 6R. Hasil bersih tetap plus 2R." },
            { t: "p", x: "Karena itu kamu tidak perlu benar terus. Yang dibutuhkan adalah risiko yang terukur dan RR yang sehat." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Modal 1.000 dolar dan risiko 2% per transaksi. Batas rugi per transaksi adalah?", opts: ["2 dolar", "20 dolar", "200 dolar", "2.000 dolar"], a: 1, why: "2% dari 1.000 dolar adalah 20 dolar." },
          { q: "Batas rugi 20 dolar, SL XAUUSD 2 desimal sejauh 200 pip, nilai 10 dolar per pip per lot. Ukuran lot yang tepat?", opts: ["0.01", "0.10", "1.00", "0.001"], a: 0, why: "20 / (200 x 10) = 0.01 lot." },
          { q: "RR 1:2 dengan win rate 40% pada 10 transaksi menghasilkan?", opts: ["Rugi 2R", "Impas", "Untung 2R", "Untung 8R"], a: 2, why: "4 menang x 2R = 8R, 6 kalah x 1R = 6R, bersih plus 2R." },
          { q: "Risiko terbesar jika angka pip 2 desimal disalin ke broker kuotasi 3 desimal?", opts: ["Ukuran lot bisa meleset sepuluh kali lipat", "Chart tidak tampil", "Spread menjadi nol", "Tidak ada pengaruh"], a: 0, why: "Nilai per poin berbeda, sehingga hitungan lot harus disesuaikan dengan kuotasi broker." }
        ]
      }
    },
    {
      id: "l2",
      title: "Disiplin dan Perlindungan Akun",
      desc: "Batas harian, drawdown, dan menghindari posisi yang terlalu besar.",
      modules: [
        {
          id: "2-1",
          title: "Batas Rugi Harian",
          desc: "Memutus siklus keputusan emosional dalam satu hari.",
          time: "3 menit baca",
          blocks: [
            { t: "p", x: "Emosi merusak akun lebih sering daripada analisa yang salah. Batas rugi harian memutus siklus itu." },
            { t: "points", items: ["Tetapkan batas harian, misalnya 3% dari modal.", "Berhenti setelah 2 loss beruntun dalam sehari.", "Tutup platform dan evaluasi, bukan menambah entry."] },
            { t: "note", label: "Aturan", x: "Batas dibuat sebelum sesi dimulai saat kepala masih dingin, bukan setelah kena loss." }
          ]
        },
        {
          id: "2-2",
          title: "Drawdown dan Pemulihan",
          desc: "Mengapa kerugian besar jauh lebih mahal dipulihkan.",
          time: "3 menit baca",
          blocks: [
            { t: "p", x: "Drawdown adalah penurunan akun dari puncaknya. Pemulihannya tidak linier." },
            { t: "points", items: ["Turun 10% butuh naik sekitar 11% untuk impas.", "Turun 25% butuh naik sekitar 33%.", "Turun 50% butuh naik 100%."] },
            { t: "note", label: "Kesimpulan", x: "Menjaga kerugian tetap kecil jauh lebih murah daripada memulihkan kerugian besar." }
          ]
        },
        {
          id: "2-3",
          title: "Menghindari Overleverage",
          desc: "Leverage tinggi bukan izin memakai lot besar.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Overleverage berarti ukuran posisi terlalu besar dibanding modal dan jarak stop loss. Leverage tinggi dari broker bukan izin untuk memakai lot besar." },
            { t: "points", items: ["Hitung lot dari risiko, bukan dari margin yang tersedia.", "Hindari membuka beberapa posisi searah yang saling berkorelasi tanpa menghitung total risikonya.", "Jangan menggeser stop loss menjauh agar tidak tersentuh."] },
            { t: "note", label: "Cek cepat", x: "Jika satu stop loss saja membuatmu tegang, lot-nya terlalu besar." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Tujuan utama batas rugi harian adalah?", opts: ["Menghentikan sesi sebelum emosi merusak akun", "Mengejar balik kerugian", "Menambah frekuensi entry", "Menghilangkan stop loss"], a: 0, why: "Batas harian menjaga keputusan tetap rasional saat sedang kalah." },
          { q: "Akun turun 50% dari puncaknya. Kenaikan yang dibutuhkan untuk kembali impas?", opts: ["50%", "75%", "100%", "25%"], a: 2, why: "Dari 50 kembali ke 100 butuh naik 100% dari posisi saat ini." },
          { q: "Overleverage paling tepat berarti?", opts: ["Ukuran posisi terlalu besar dibanding modal dan jarak stop loss", "Memakai terlalu banyak indikator", "Trading di akhir pekan", "Menggunakan akun demo"], a: 0, why: "Masalahnya ada pada ukuran posisi, bukan pada besarnya leverage yang tersedia." },
          { q: "Aturan loss beruntun dalam kelas ini?", opts: ["Berhenti setelah 2 loss beruntun dalam sehari", "Gandakan lot setelah loss", "Tidak ada batasan", "Pindah ke timeframe kecil untuk membalas"], a: 0, why: "Berhenti memberi waktu untuk mengevaluasi, bukan melanjutkan keputusan emosional." }
        ]
      }
    }
  ]
});
