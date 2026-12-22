// Materi Trading Plan dan Checklist Eksekusi
window.DZ_KELAS = window.DZ_KELAS || [];
window.DZ_KELAS.push({
  id: "plan",
  name: "Trading Plan",
  role: "Modul 12",
  initials: "12",
  image: "assets/images/kelas-plan.jpg",
  title: "Menyusun Rencana dan Checklist Sebelum Entry",
  desc: "Mengubah analisa menjadi rencana tertulis yang bisa dieksekusi dengan tenang dan konsisten.",
  members: 68,
  levels: [
    {
      id: "l1",
      title: "Rencana yang Bisa Dijalankan",
      desc: "Rencana harian, checklist entry, dan aturan berhenti.",
      modules: [
        {
          id: "1-1",
          title: "Rencana Trading Harian",
          desc: "Keputusan dibuat sebelum pasar bergerak, bukan di tengahnya.",
          time: "4 menit baca",
          blocks: [
            { t: "p", x: "Trader yang membuat keputusan saat harga sedang bergerak cenderung dipimpin emosi. Rencana tertulis memindahkan keputusan ke waktu ketika kepala masih dingin." },
            { t: "points", items: ["Catat bias timeframe besar dan level penting hari itu.", "Tandai berita berdampak tinggi pada kalender News.", "Tentukan skenario naik dan skenario turun beserta syaratnya.", "Tentukan batas jumlah trade dan batas rugi harian."] },
            { t: "note", label: "Aturan", x: "Jika kondisi pada rencana tidak terpenuhi, tidak ada trade. Tidak entry juga merupakan hasil dari rencana yang berjalan." }
          ]
        },
        {
          id: "1-2",
          title: "Checklist Sebelum Entry",
          desc: "Daftar singkat yang menahan keputusan impulsif.",
          time: "4 menit baca",
          blocks: [
            { t: "points", ordered: true, items: ["Apakah bias timeframe besar mendukung arah entry?", "Apakah harga berada di area yang sudah direncanakan?", "Apakah ada konfirmasi di timeframe kecil?", "Apakah stop loss berada di balik struktur dan lot sudah dihitung?", "Apakah Risk:Reward minimal 1:2 dan tidak ada berita besar dalam waktu dekat?"] },
            { t: "p", x: "Jika satu saja jawabannya tidak, tunggu. Checklist bukan formalitas, ia adalah rem yang bekerja saat kamu paling ingin masuk." }
          ]
        },
        {
          id: "1-3",
          title: "Aturan Berhenti dan Evaluasi",
          desc: "Kapan menutup layar dan apa yang dicatat sesudahnya.",
          time: "4 menit baca",
          blocks: [
            { t: "points", items: ["Berhenti setelah mencapai batas rugi harian, apa pun kondisinya.", "Berhenti setelah beberapa kekalahan beruntun dan ambil jeda.", "Jangan menambah lot untuk mengejar kerugian.", "Catat hasil dan alasan setiap keputusan di jurnal sebelum menutup sesi."] },
            { t: "note", label: "Kebiasaan Profesional", x: "Akun yang bertahan lama dibangun dari kerugian kecil yang dikendalikan, bukan dari satu kemenangan besar." }
          ]
        }
      ],
      quiz: {
        passCorrect: 3,
        questions: [
          { q: "Kapan keputusan trading idealnya dibuat?", opts: ["Sebelum sesi, saat kepala dingin", "Saat harga sedang melonjak", "Setelah melihat hasil", "Secara acak"], a: 0, why: "Rencana tertulis menggeser keputusan ke waktu tanpa tekanan emosi harga yang bergerak." },
          { q: "Jika satu poin checklist tidak terpenuhi, tindakan yang benar adalah?", opts: ["Menunggu atau tidak entry", "Tetap entry dengan lot kecil", "Menghapus stop loss", "Menambah leverage"], a: 0, why: "Checklist berfungsi menahan entry yang belum memenuhi syarat." },
          { q: "Apa yang dilakukan setelah mencapai batas rugi harian?", opts: ["Berhenti trading hari itu", "Menambah lot untuk mengejar", "Mengubah rencana", "Membuka semua pair"], a: 0, why: "Batas rugi harian melindungi akun dari spiral keputusan emosional." },
          { q: "Mengapa mencatat alasan keputusan di jurnal itu penting?", opts: ["Agar bisa dievaluasi dan diperbaiki", "Supaya terlihat profesional", "Karena wajib oleh broker", "Tidak penting"], a: 0, why: "Catatan memungkinkan kamu menemukan pola kesalahan yang berulang." }
        ]
      }
    }
  ]
});
