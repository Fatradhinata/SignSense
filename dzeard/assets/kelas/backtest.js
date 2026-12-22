// Materi Backtesting dan Validasi Strategi
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "backtest",
  name: "Backtesting",
  role: "Modul 10",
  initials: "10",
  image: "assets/images/kelas-backtest.jpg",
  title: "Menguji Strategi Sebelum Memakai Uang Sungguhan",
  desc: "Cara menguji aturan trading secara jujur dan membaca hasilnya tanpa menipu diri sendiri.",
  members: 76,
  levels: [
    {
      id: "l1",
      title: "Menguji dengan Jujur",
      desc: "Aturan tertulis, sampel yang cukup, dan metrik yang bermakna.",
      modules: [
        {
          id: "1-1",
          title: "Menulis Aturan yang Bisa Diuji",
          desc: "Strategi yang tidak bisa ditulis tidak bisa diuji.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Backtest hanya berguna jika aturannya objektif. Dua orang yang membaca aturanmu harus mengambil keputusan yang sama pada chart yang sama." },
            { t: "points", items: ["Tentukan kondisi masuk yang jelas dan terukur.", "Tentukan letak stop loss dan target secara pasti.", "Tentukan sesi, pair, dan timeframe yang dipakai.", "Tulis semuanya sebelum mulai menguji, bukan sesudah melihat hasilnya."] },
            { t: "note", label: "Jebakan", x: "Mengubah aturan setelah melihat hasil sama dengan menyesuaikan jawaban dengan soal. Hasil yang indah itu tidak akan terulang di pasar nyata." }
          ]
        },
        {
          id: "1-2",
          title: "Ukuran Sampel dan Metrik",
          desc: "Berapa banyak trade yang cukup dan apa yang perlu dihitung.",
          time: "5 menit baca",
          blocks: [
            { t: "p", x: "Sepuluh trade tidak membuktikan apa pun. Usahakan puluhan sampai ratusan trade yang tersebar di berbagai kondisi pasar." },
            { t: "points", items: ["Win rate: persentase trade yang menang.", "Rata-rata Risk:Reward: rata-rata keuntungan dibanding kerugian.", "Expectancy: rata-rata hasil per trade setelah memperhitungkan win rate dan R:R.", "Max drawdown: penurunan terdalam dari puncak saldo ke lembah."] },
            { t: "note", label: "Contoh", x: "Win rate 40 persen dengan rata-rata R:R 1:2 tetap menguntungkan. Win rate tinggi dengan R:R kecil bisa saja merugi." }
          ]
        },
        {
          id: "1-3",
          title: "Dari Backtest ke Akun Demo",
          desc: "Tahap validasi sebelum memakai uang nyata.",
          time: "4 menit baca",
          blocks: [
            { t: "points", items: ["Jalankan strategi di akun demo dengan aturan yang sama selama beberapa minggu.", "Bandingkan hasil demo dengan hasil backtest.", "Catat setiap deviasi dan penyebabnya, seperti spread atau emosi.", "Baru mulai dengan ukuran risiko kecil di akun nyata."] },
            { t: "note", label: "Prinsip", x: "Tujuan validasi bukan membuktikan kamu benar, melainkan menemukan kelemahan selagi biayanya masih murah." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Mengapa aturan backtest harus ditulis sebelum menguji?", opts: ["Agar tidak menyesuaikan aturan dengan hasil", "Supaya laporannya lebih panjang", "Karena broker mewajibkannya", "Tidak ada alasan"], a: 0, why: "Aturan yang diubah setelah melihat hasil hanya menghasilkan angka yang tampak bagus tanpa nilai nyata." },
          { q: "Berapa trade yang kira-kira cukup untuk menarik kesimpulan awal?", opts: ["Puluhan sampai ratusan", "Dua atau tiga", "Satu trade besar", "Cukup lima"], a: 0, why: "Sampel kecil sangat rentan terhadap keberuntungan sehingga hasilnya menyesatkan." },
          { q: "Strategi win rate 40 persen dengan rata-rata R:R 1:2 itu?", opts: ["Bisa tetap menguntungkan", "Pasti rugi", "Tidak bisa dihitung", "Sama dengan impas selalu"], a: 0, why: "Kemenangan yang lebih besar dari kekalahan dapat menutup frekuensi kalah yang lebih sering." },
          { q: "Tahap setelah backtest dan sebelum akun nyata adalah?", opts: ["Uji di akun demo", "Menaikkan lot", "Menghapus jurnal", "Mengganti strategi"], a: 0, why: "Akun demo menguji eksekusi nyata dengan risiko rendah sebelum memakai uang sungguhan." }
        ]
      }
    }
  ]
});
