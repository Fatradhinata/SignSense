// Kelas Tim Dzeard: Psikologi Eksekusi dan Jurnal Trade
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "tim",
  name: "Psikologi & Jurnal",
  role: "Modul 04",
  initials: "04",
  image: "assets/images/kelas-04.jpg",
  title: "Psikologi Eksekusi dan Jurnal Trade",
  desc: "Mengendalikan emosi saat eksekusi, menyusun rencana sebelum entry, lalu belajar dari jurnal dan review mingguan.",
  members: 39,
  levels: [
    {
      id: "l1",
      title: "Mental dan Rencana Trade",
      desc: "FOMO, revenge trade, rencana entry, dan loss beruntun.",
      modules: [
        {
          id: "1-1",
          title: "FOMO dan Revenge Trade",
          desc: "Dua keputusan emosional yang paling sering merusak akun.",
          time: "3 menit baca",
          blocks: [
            { t: "p", x: "FOMO muncul saat harga sudah bergerak jauh dan kamu takut tertinggal. Revenge trade muncul setelah loss dan kamu ingin segera menebusnya. Keduanya sama: keputusan diambil oleh emosi, bukan oleh rencana." },
            { t: "points", items: ["Tanda FOMO: entry tanpa level stop loss yang jelas.", "Tanda revenge trade: lot membesar setelah kalah.", "Obat keduanya: tidak ada entry tanpa checklist."] },
            { t: "note", label: "Ingat", x: "Pasar akan selalu menyediakan setup berikutnya. Tertinggal satu candle bukan berarti kehilangan peluang." }
          ]
        },
        {
          id: "1-2",
          title: "Rencana Trade Sebelum Entry",
          desc: "Lima hal yang harus tertulis sebelum order.",
          time: "3 menit baca",
          blocks: [
            { t: "points", ordered: true, items: ["Alasan entry: bias dan konfirmasi apa yang terpenuhi.", "Level stop loss beserta alasannya.", "Target dan rasio Risk:Reward.", "Ukuran lot dari kalkulator.", "Kondisi batal: apa yang membuat setup tidak valid lagi."] },
            { t: "p", x: "Tulis kelima poin ini sebelum order. Jika kamu tidak bisa menuliskannya, berarti belum ada setup." }
          ]
        },
        {
          id: "1-3",
          title: "Mengelola Loss Beruntun",
          desc: "Respons yang tepat saat beberapa trade berturut-turut kalah.",
          time: "3 menit baca",
          blocks: [
            { t: "p", x: "Loss beruntun tidak terhindarkan, bahkan pada strategi dengan win rate baik." },
            { t: "points", items: ["Setelah 2 loss beruntun hari ini: berhenti dan evaluasi.", "Periksa apakah kamu melanggar rencana atau pasar memang tidak mendukung.", "Kembali di sesi berikutnya dengan ukuran risiko normal, bukan lebih besar."] },
            { t: "note", label: "Perspektif", x: "Satu loss yang sesuai rencana adalah biaya bisnis. Satu loss yang melanggar rencana adalah pelajaran." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "FOMO paling tepat ditangani dengan?", opts: ["Entry cepat agar tidak ketinggalan", "Menunggu setup yang sesuai rencana", "Menggandakan lot", "Berpindah instrumen terus-menerus"], a: 1, why: "Obat FOMO adalah checklist: tidak ada setup, tidak ada entry." },
          { q: "Revenge trade adalah?", opts: ["Entry impulsif untuk membalas kerugian sebelumnya", "Entry sesuai rencana", "Take profit parsial", "Review mingguan"], a: 0, why: "Tandanya biasanya lot membesar dan alasan entry tidak jelas." },
          { q: "Rencana trade sebelum entry minimal memuat?", opts: ["Alasan entry, stop loss, target, dan ukuran lot", "Hanya arah buy atau sell", "Prediksi berita saja", "Nama broker"], a: 0, why: "Rencana yang utuh membuat keputusan tidak bergantung pada emosi saat berjalan." },
          { q: "Setelah beberapa loss beruntun, langkah terbaik?", opts: ["Berhenti, evaluasi, dan kembali di sesi berikutnya", "Naikkan lot", "Hapus stop loss", "Ganti strategi tiap trade"], a: 0, why: "Berhenti memutus siklus emosional dan memberi ruang evaluasi." }
        ]
      }
    },
    {
      id: "l2",
      title: "Jurnal dan Evaluasi",
      desc: "Mencatat, meninjau, dan membangun rutinitas harian.",
      modules: [
        {
          id: "2-1",
          title: "Jurnal Trade yang Berguna",
          desc: "Apa yang dicatat agar jurnal benar-benar mengubah hasil.",
          time: "3 menit baca",
          blocks: [
            { t: "points", items: ["Tanggal, instrumen, dan arah.", "Alasan entry beserta tangkapan layar chart.", "Ukuran lot, stop loss, target, dan hasil dalam R.", "Kondisi emosi saat entry.", "Satu pelajaran dari trade tersebut."] },
            { t: "note", label: "Catatan", x: "Jurnal yang hanya mencatat profit tidak membantu. Yang membantu adalah alasan dan emosi di baliknya." }
          ]
        },
        {
          id: "2-2",
          title: "Review Mingguan",
          desc: "Mencari pola kesalahan, bukan menghakimi satu trade.",
          time: "3 menit baca",
          blocks: [
            { t: "p", x: "Setiap akhir pekan, buka jurnal dan cari pola, bukan menghakimi satu trade." },
            { t: "points", items: ["Pada kondisi apa loss terbesar terjadi?", "Berapa persen trade yang mengikuti checklist?", "Hari atau sesi mana yang paling tidak konsisten?"] },
            { t: "note", label: "Aturan perubahan", x: "Ubah satu hal per minggu. Mengubah banyak hal sekaligus membuat hasilnya tidak bisa dibaca." }
          ]
        },
        {
          id: "2-3",
          title: "Rutinitas Harian Trader",
          desc: "Urutan kerja yang sama setiap hari agar keputusan terasa ringan.",
          time: "3 menit baca",
          blocks: [
            { t: "points", ordered: true, items: ["Cek kalender News dan tandai rilis High Impact.", "Tentukan bias dari timeframe besar di halaman Chart.", "Tetapkan batas rugi harian.", "Eksekusi hanya setup yang lolos checklist.", "Tutup sesi dan isi jurnal."] },
            { t: "p", x: "Rutinitas yang sama setiap hari membuat keputusan terasa ringan, dan hasilnya bisa dievaluasi." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Data yang paling berguna dalam jurnal trade adalah?", opts: ["Alasan entry, emosi, hasil, dan pelajaran", "Hanya jumlah profit", "Tebakan berita", "Nama indikator yang dipakai"], a: 0, why: "Alasan dan emosi menjelaskan mengapa hasil terjadi, bukan hanya apa hasilnya." },
          { q: "Review mingguan dilakukan untuk?", opts: ["Mencari pola kesalahan yang berulang", "Mengganti strategi tiap minggu", "Menghitung profit saja", "Menghapus jurnal lama"], a: 0, why: "Pola yang berulang adalah bahan perbaikan paling berharga." },
          { q: "Rutinitas yang tepat sebelum sesi trading?", opts: ["Cek kalender news, tentukan bias, siapkan batas risiko", "Langsung buka posisi", "Menelusuri media sosial", "Menambah modal"], a: 0, why: "Persiapan yang sama setiap hari mengurangi keputusan impulsif." },
          { q: "Jurnal menunjukkan loss terbanyak saat entry di luar rencana. Solusi paling tepat?", opts: ["Perketat aturan: tidak entry tanpa checklist", "Perbesar lot", "Tambah indikator", "Hentikan jurnal"], a: 0, why: "Pelanggaran rencana adalah akar masalahnya, jadi aturan checklist yang diperketat." }
        ]
      }
    }
  ]
});
