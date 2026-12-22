// Dzeard Level 0 Data Store (Iterasi 1 - localStorage backed, ready for Prisma/PostgreSQL)
const DZEARD_STORE_KEY = 'dzeard_store_v8';

const SEED_DATA = {
  config: {
    partnerUrl: 'https://broker-partner.example/ref/dzeard',
    vipTelegramUrl: 'https://t.me/+dzeard-vip-placeholder',
  },
  session: {
    loggedInEmail: null,
  },
  mentors: [
    {
      id: 'cls-dzeard',
      kelasId: 'dzeard',
      lessonId: 'les-1',
      name: 'Struktur Pasar',
      role: 'Modul 01',
      title: 'SMC, Daily Bias, dan PDH/PDL',
      module: 'SMC & Teknikal',
      sessions: '2 Level',
      members: 142,
      initials: '01',
      image: 'assets/images/kelas-dzeard.jpg',
    },
    {
      id: 'cls-yoga',
      kelasId: 'yoga',
      lessonId: 'les-3',
      name: 'Fundamental',
      role: 'Modul 02',
      title: 'Fundamental dan Pembacaan News',
      module: 'Fundamental & News',
      sessions: '2 Level',
      members: 84,
      initials: '02',
      image: 'assets/images/kelas-yoga.jpg',
    },
    {
      id: 'cls-ilham',
      kelasId: 'ilham',
      lessonId: 'les-5',
      name: 'Manajemen Risiko',
      role: 'Modul 03',
      title: 'Manajemen Risiko dan Kalkulasi Lot',
      module: 'Risk & Psikologi',
      sessions: '2 Level',
      members: 63,
      initials: '03',
      image: 'assets/images/kelas-ilham.jpg',
    },
    {
      id: 'cls-mentor4',
      kelasId: 'tim',
      lessonId: 'les-5',
      name: 'Psikologi & Jurnal',
      role: 'Modul 04',
      title: 'Psikologi Eksekusi dan Jurnal Trade',
      module: 'Risk & Psikologi',
      sessions: '2 Level',
      members: 39,
      initials: '04',
      image: 'assets/images/kelas-04.jpg',
    },
    {
      id: 'cls-dzeard-2',
      kelasId: 'dzeard',
      lessonId: 'les-2',
      name: 'Likuiditas & POI',
      role: 'Level 02',
      title: 'Liquidity Sweep dan Order Block',
      module: 'SMC & Teknikal',
      sessions: 'Level 02',
      members: 118,
      initials: '01',
      image: 'assets/images/kelas-dzeard.jpg',
    },
    {
      id: 'cls-yoga-2',
      kelasId: 'yoga',
      lessonId: 'les-4',
      name: 'Intermarket',
      role: 'Level 02',
      title: 'Korelasi DXY, US10Y dan XAUUSD',
      module: 'Fundamental & News',
      sessions: 'Level 02',
      members: 71,
      initials: '02',
      image: 'assets/images/kelas-yoga.jpg',
    },
    {
      id: 'cls-ilham-2',
      kelasId: 'ilham',
      lessonId: 'les-5',
      name: 'Position Sizing',
      role: 'Level 02',
      title: 'Position Sizing dan Disiplin R:R',
      module: 'Risk & Psikologi',
      sessions: 'Level 02',
      members: 55,
      initials: '03',
      image: 'assets/images/kelas-ilham.jpg',
    },
    {
      id: 'cls-smc-mss',
      kelasId: 'dzeard',
      lessonId: 'les-1',
      name: 'Market Structure',
      role: 'Level 01',
      title: 'Valid High, Valid Low, dan MSS',
      module: 'SMC & Teknikal',
      sessions: 'Level 01',
      members: 129,
      initials: '01',
      image: 'assets/images/kelas-dzeard.jpg',
    },
    {
      id: 'cls-news-nfp',
      kelasId: 'yoga',
      lessonId: 'les-3',
      name: 'High Impact News',
      role: 'Level 01',
      title: 'Membaca NFP, CPI, dan FOMC',
      module: 'Fundamental & News',
      sessions: 'Level 01',
      members: 96,
      initials: '02',
      image: 'assets/images/kelas-yoga.jpg',
    },
    {
      id: 'cls-drawdown',
      kelasId: 'ilham',
      lessonId: 'les-5',
      name: 'Batas Drawdown',
      role: 'Level 02',
      title: 'Perlindungan Akun dan Batas Rugi',
      module: 'Risk & Psikologi',
      sessions: 'Level 02',
      members: 48,
      initials: '03',
      image: 'assets/images/kelas-ilham.jpg',
    },
    {
      id: 'cls-evaluasi',
      kelasId: 'tim',
      lessonId: 'les-5',
      name: 'Evaluasi Mingguan',
      role: 'Level 02',
      title: 'Audit Trade dan Review Konsistensi',
      module: 'Risk & Psikologi',
      sessions: 'Level 02',
      members: 44,
      initials: '04',
      image: 'assets/images/kelas-04.jpg',
    },
  ],
  faqs: {
    umum: [
      {
        q: 'Apa itu Dzeard dan apa bedanya dengan grup sinyal biasa?',
        a: 'Dzeard adalah platform edukasi trading terstruktur yang fokus pada struktur pasar (SMC), fundamental makroekonomi, dan manajemen risiko. Fokus utamanya bukan melempar sinyal instan, melainkan melatih member membaca pasar secara mandiri.',
      },
      {
        q: 'Apakah kalkulator lot dan artikel blog bisa diakses gratis?',
        a: 'Ya. Halaman Blog & News serta Kalkulator Lot XAUUSD (2 vs 3 desimal) terbuka gratis tanpa perlu login.',
      },
      {
        q: 'Apakah website ini aman dari serangan siber atau penyusupan judol?',
        a: 'Arsitektur produksi Dzeard memakai Next.js, database terisolasi, dan Cloudflare WAF (bukan WordPress atau plugin PHP lawas). Seluruh akses admin dibatasi autentikasi ketat dan proteksi bot.',
      },
    ],
    akses: [
      {
        q: 'Bagaimana cara membuka akses semua materi dan grup VIP?',
        a: 'Daftar akun member di halaman Akses, kirim data yang diminta untuk verifikasi tim admin, lalu seluruh modul video dan grup diskusi akan terbuka otomatis.',
      },
      {
        q: 'Berapa lama proses verifikasi unlock oleh admin?',
        a: 'Proses pengecekan dilakukan manual pada jam operasional tim admin hingga status akunmu berubah menjadi aktif.',
      },
    ],
    materi: [
      {
        q: 'Format materi apa saja yang tersedia di dalam portal?',
        a: 'Setiap kelas berisi kombinasi video pembelajaran dan ringkasan teks terstruktur, mulai dari SMC & Struktur Pasar, Fundamental NFP/CPI/The Fed, hingga Manajemen Risiko.',
      },
      {
        q: 'Kapan program Funded dan Turnamen Trading dibuka?',
        a: 'Menu Funded dan Turnamen saat ini berstatus segera hadir sebagai tahap pengembangan berikutnya setelah fondasi Level 0 berjalan stabil.',
      },
    ],
  },
  members: [
    {
      id: 'm-1',
      name: 'Raka Pratama',
      email: 'raka@example.com',
      memberCode: 'DZ-882941',
      status: 'UNLOCKED',
      submittedAt: '2026-12-20',
    },
    {
      id: 'm-2',
      name: 'Nadia Putri',
      email: 'nadia@example.com',
      memberCode: 'DZ-910443',
      status: 'PENDING',
      submittedAt: '2026-12-22',
    },
  ],
  articles: [
    {
      id: 'art-1',
      slug: 'cara-membaca-nfp-tanpa-terjebak-spike',
      category: 'Fundamental',
      title: 'Cara Membaca Data NFP Tanpa Terjebak Spike Dua Arah',
      readTime: '6 menit baca',
      publishedAt: '22 Des 2026',
      summary: 'Pahami struktur rilis Non-Farm Payrolls (Actual vs Forecast vs Revisi) agar tidak ikut FOMO pada 60 detik pertama saat spread melebar.',
      content: [
        'Non-Farm Payrolls (NFP) adalah salah satu data ketenagakerjaan paling berpengaruh di Amerika Serikat. Setiap kali dirilis, likuiditas di pair USD dan XAUUSD sering menyempit sementara sehingga muncul pergerakan tajam dua arah dalam hitungan detik.',
        'Kesalahan paling umum pemula adalah hanya melihat angka utama (Actual vs Forecast) lalu langsung menekan Buy atau Sell di detik ke-1. Padahal pasar institusi membaca tiga komponen sekaligus: angka NFP utama, revisi bulan sebelumnya, tingkat pengangguran, dan pertumbuhan upah (Average Hourly Earnings).',
        'Aturan praktis Dzeard saat rilis berita berdampak tinggi:',
        '• Catat skenario sebelum rilis (bullish USD vs bearish USD), jangan menebak di tengah candle pertama.\n• Tunggu struktur harga kembali rapi setelah 5-15 menit pertama ketika spread kembali normal.\n• Turunkan risiko per transaksi minimal setengah dari risiko harian normal bila tetap ingin berpartisipasi.'
      ],
    },
    {
      id: 'art-2',
      slug: 'memahami-cpi-as-dan-dampaknya-ke-xauusd',
      category: 'Makro',
      title: 'Memahami CPI Amerika Serikat dan Hubungannya dengan XAUUSD',
      readTime: '5 menit baca',
      publishedAt: '20 Des 2026',
      summary: 'Inflasi CPI menggerakkan ekspektasi suku bunga The Fed, yang langsung memengaruhi imbal hasil obligasi AS (US10Y) dan daya tarik emas.',
      content: [
        'Consumer Price Index (CPI) mengukur perubahan harga barang dan jasa konsumen. Bagi pelaku pasar emas (XAUUSD), CPI penting bukan karena angka inflasinya sendiri, melainkan karena dampaknya terhadap arah suku bunga The Fed.',
        'Ketika Core CPI dirilis di atas ekspektasi, pasar cenderung mengurangi ekspektasi pemangkasan suku bunga. Akibatnya, yield obligasi AS dan DXY menguat, sehingga emas yang tidak memberikan bunga sering mengalami tekanan jangka pendek.',
        'Sebaliknya, ketika inflasi melandai konsisten di bawah perkiraan, pasar mulai mem-price in pelonggaran moneter. Inilah konteks makro yang wajib dibaca sebelum mencari setup teknikal di timeframe kecil.'
      ],
    },
    {
      id: 'art-3',
      slug: 'perbedaan-2-desimal-vs-3-desimal-xauusd',
      category: 'Manajemen Risiko',
      title: 'Perbedaan 2 Desimal vs 3 Desimal pada XAUUSD Saat Menghitung Lot',
      readTime: '4 menit baca',
      publishedAt: '18 Des 2026',
      summary: 'Banyak trader salah ukuran lot 10x lipat hanya karena tidak menyadari perbedaan kuotasi 2 desimal (0.01) dan 3 desimal (0.001) di broker.',
      content: [
        'Setiap broker dapat menampilkan harga XAUUSD dalam 2 angka di belakang koma (contoh: 2650.25) atau 3 angka di belakang koma (contoh: 2650.255). Perbedaan satu digit ini sering membuat pemula keliru saat menyalin angka Stop Loss pips ke kalkulator lot.',
        'Pada kuotasi 2 desimal, 1 pip standar emas biasanya mewakili perubahan $0.10 ($10 per pip untuk 1.00 lot standar 100 oz). Pada kuotasi 3 desimal, 1 poin terakhir mewakili $0.01 ($1 per poin untuk 1.00 lot).',
        'Di halaman Tools Dzeard, kamu bisa memilih langsung mode 2 desimal atau 3 desimal agar hasil ukuran lot selalu selaras dengan layar MetaTrader yang kamu pakai.'
      ],
    },
    {
      id: 'art-4',
      slug: 'liquidity-sweep-dan-market-structure-shift',
      category: 'SMC',
      title: 'Liquidity Sweep dan Market Structure Shift (MSS): Dasar Pemetaan Bias',
      readTime: '7 menit baca',
      publishedAt: '15 Des 2026',
      summary: 'Mengapa harga sering menyentuh area stop loss terlebih dahulu sebelum bergerak ke arah sebenarnya, dan cara menunggunya dengan sabar.',
      content: [
        'Area equal highs dan equal lows sering menjadi tempat berkumpulnya order stop loss retail. Dalam pendekatan Smart Money Concept (SMC), pergerakan menembus level tersebut lalu berbalik cepat disebut liquidity sweep.',
        'Sweep saja belum cukup untuk langsung entry. Konfirmasi paling penting adalah penutupan candle impulsif yang mematahkan struktur minor sebelumnya (Market Structure Shift / MSS), lalu menunggu harga kembali ke area diskon seperti FVG atau order block.',
        'Selalu kombinasikan pembacaan struktur dengan batas kerugian tetap (1%-2% per transaksi) agar satu analisa yang meleset tidak merusak keseimbangan akun.'
      ],
    },
  ],
  lessons: [
    {
      id: 'les-1',
      module: 'SMC & Teknikal',
      order: '01',
      title: 'Memahami Struktur Pasar & Multi-Timeframe',
      duration: '14:20',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      summary: 'Cara menentukan bias harian dari HTF (H4/D1) lalu menyelaraskan eksekusi di M15 tanpa melawan arus utama.',
      notes: '1. Tandai swing high dan swing low terbaru pada H4.\n2. Hindari mencari counter-trend saat harga baru saja menembus struktur impulsif.\n3. Pastikan minimal rasio Risk:Reward 1:2 sebelum menempatkan order.'
    },
    {
      id: 'les-2',
      module: 'SMC & Teknikal',
      order: '02',
      title: 'Liquidity Sweep & Validasi Order Block',
      duration: '18:05',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      summary: 'Membedakan order block yang punya likuiditas nyata dibandingkan area supply/demand acak yang mudah ditembus.',
      notes: '1. Cek apakah ada equal highs/lows di depan zona.\n2. Pastikan ada perpindahan harga (displacement) dan Fair Value Gap.\n3. Tunggu reaksi penutupan candle di dalam zona sebelum konfirmasi entry.'
    },
    {
      id: 'les-3',
      module: 'Fundamental & News',
      order: '03',
      title: 'Cara Membaca Kalender Ekonomi (NFP, CPI, FOMC)',
      duration: '16:40',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      summary: 'Alur persiapan 30 menit sebelum berita besar AS dirilis dan cara menghindari pelebaran spread ekstrem.',
      notes: '1. Fokus hanya pada berita berdampak tinggi (USD).\n2. Bandingkan Actual, Forecast, dan Revisi bulan lalu.\n3. Tunggu 5-15 menit pasca rilis jika volatilitas masih liar.'
    },
    {
      id: 'les-4',
      module: 'Fundamental & News',
      order: '04',
      title: 'Korelasi DXY, Yield US10Y & XAUUSD',
      duration: '12:55',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      summary: 'Menggunakan imbal hasil obligasi AS sebagai kompas makro untuk memahami alasan emas menguat atau tertekan.',
      notes: '1. Pantau US10Y dan DXY sebelum sesi London & New York.\n2. Waspadai divergensi ketika emas tetap kuat meski DXY naik (tanda permintaan safe haven).'
    },
    {
      id: 'les-5',
      module: 'Risk & Psikologi',
      order: '05',
      title: 'Position Sizing & Aturan Batas Rugi Harian',
      duration: '11:30',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      summary: 'Mengunci risiko maksimal per posisi dan menghentikan sesi trading otomatis saat menyentuh batas rugi harian.',
      notes: '1. Risiko ideal pemula: 0.5%-1% per transaksi.\n2. Maksimal 2 transaksi loss beruntun dalam 1 hari.\n3. Selalu hitung lot dari jarak SL, bukan dari feeling.'
    },
  ],
};

function loadStore() {
  try {
    const raw = localStorage.getItem(DZEARD_STORE_KEY);
    if (!raw) {
      localStorage.setItem(DZEARD_STORE_KEY, JSON.stringify(SEED_DATA));
      return structuredClone(SEED_DATA);
    }
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(SEED_DATA),
      ...parsed,
      config: { ...SEED_DATA.config, ...(parsed.config || {}) },
      session: { ...SEED_DATA.session, ...(parsed.session || {}) },
    };
  } catch (e) {
    return structuredClone(SEED_DATA);
  }
}

function saveStore(data) {
  try {
    localStorage.setItem(DZEARD_STORE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to persist store', e);
  }
}

function resetStore() {
  localStorage.removeItem(DZEARD_STORE_KEY);
  return loadStore();
}

function getCurrentMember(store) {
  if (!store.session || !store.session.loggedInEmail) return null;
  return store.members.find(
    (m) => m.email.toLowerCase() === store.session.loggedInEmail.toLowerCase()
  ) || null;
}

function isMemberUnlocked(store) {
  const m = getCurrentMember(store);
  return !!(m && m.status === 'UNLOCKED');
}
