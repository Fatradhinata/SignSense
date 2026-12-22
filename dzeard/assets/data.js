// Dzeard Level 0 Data Store (Iterasi 1 - localStorage backed, ready for Prisma/PostgreSQL)
const DZEARD_STORE_KEY = 'dzeard_store_v4';

const DEFAULT_SVG_CHARTS = {
  sweep_bull: `
    <svg viewBox="0 0 440 190" class="w-full h-auto">
      <line x1="20" y1="130" x2="420" y2="130" stroke="rgba(255,255,255,0.22)" stroke-dasharray="4 4"/>
      <text x="24" y="123" fill="#71717A" font-size="10">Equal Lows (Sell-Side Liquidity)</text>
      <line x1="245" y1="76" x2="420" y2="76" stroke="rgba(255,255,255,0.35)" stroke-dasharray="3 3"/>
      <text x="305" y="69" fill="#A1A1AA" font-size="10">Minor High (BOS)</text>
      <g stroke-width="1.5">
        <line x1="55" y1="54" x2="55" y2="128" stroke="#71717A"/><rect x="49" y="68" width="12" height="36" fill="#3F3F46"/>
        <line x1="88" y1="78" x2="88" y2="130" stroke="#A1A1AA"/><rect x="82" y="88" width="12" height="34" fill="#52525B"/>
        <line x1="121" y1="84" x2="121" y2="112" stroke="#E4E4E7"/><rect x="115" y="88" width="12" height="18" fill="#E4E4E7"/>
        <line x1="154" y1="80" x2="154" y2="130" stroke="#A1A1AA"/><rect x="148" y="86" width="12" height="40" fill="#3F3F46"/>
        <line x1="187" y1="100" x2="187" y2="160" stroke="#F4F4F5"/><rect x="181" y="114" width="12" height="22" fill="#18181B" stroke="#E4E4E7"/>
        <line x1="220" y1="90" x2="220" y2="150" stroke="#F4F4F5"/><rect x="214" y="96" width="12" height="36" fill="#F4F4F5"/>
        <line x1="253" y1="70" x2="253" y2="108" stroke="#F4F4F5"/><rect x="247" y="76" width="12" height="24" fill="#F4F4F5"/>
        <line x1="286" y1="48" x2="286" y2="86" stroke="#F4F4F5"/><rect x="280" y="54" width="12" height="26" fill="#F4F4F5"/>
        <line x1="319" y1="42" x2="319" y2="72" stroke="#E4E4E7"/><rect x="313" y="52" width="12" height="16" fill="#3F3F46"/>
        <line x1="352" y1="56" x2="352" y2="94" stroke="#A1A1AA"/><rect x="346" y="64" width="12" height="20" fill="#3F3F46"/>
        <circle cx="352" cy="86" r="5" fill="#FFFFFF" opacity="0.9"/>
        <text x="364" y="90" fill="#FFFFFF" font-size="11" font-weight="600">?</text>
      </g>
    </svg>`,
  sweep_bear: `
    <svg viewBox="0 0 440 190" class="w-full h-auto">
      <line x1="20" y1="56" x2="420" y2="56" stroke="rgba(255,255,255,0.22)" stroke-dasharray="4 4"/>
      <text x="24" y="48" fill="#71717A" font-size="10">Equal Highs (Buy-Side Liquidity)</text>
      <line x1="230" y1="112" x2="420" y2="112" stroke="rgba(255,255,255,0.35)" stroke-dasharray="3 3"/>
      <text x="305" y="126" fill="#A1A1AA" font-size="10">Minor Low (MSS)</text>
      <g stroke-width="1.5">
        <line x1="55" y1="58" x2="55" y2="130" stroke="#A1A1AA"/><rect x="49" y="80" width="12" height="36" fill="#E4E4E7"/>
        <line x1="88" y1="56" x2="88" y2="108" stroke="#A1A1AA"/><rect x="82" y="66" width="12" height="30" fill="#E4E4E7"/>
        <line x1="121" y1="74" x2="121" y2="118" stroke="#71717A"/><rect x="115" y="82" width="12" height="26" fill="#3F3F46"/>
        <line x1="154" y1="56" x2="154" y2="110" stroke="#E4E4E7"/><rect x="148" y="64" width="12" height="34" fill="#E4E4E7"/>
        <line x1="187" y1="24" x2="187" y2="82" stroke="#F4F4F5"/><rect x="181" y="52" width="12" height="22" fill="#3F3F46"/>
        <line x1="220" y1="62" x2="220" y2="112" stroke="#71717A"/><rect x="214" y="70" width="12" height="32" fill="#3F3F46"/>
        <line x1="253" y1="88" x2="253" y2="144" stroke="#71717A"/><rect x="247" y="96" width="12" height="36" fill="#3F3F46"/>
        <line x1="286" y1="112" x2="286" y2="154" stroke="#71717A"/><rect x="280" y="120" width="12" height="24" fill="#3F3F46"/>
        <line x1="319" y1="90" x2="319" y2="126" stroke="#E4E4E7"/><rect x="313" y="96" width="12" height="22" fill="#E4E4E7"/>
        <line x1="352" y1="76" x2="352" y2="114" stroke="#A1A1AA"/><rect x="346" y="82" width="12" height="20" fill="#18181B" stroke="#E4E4E7"/>
        <circle cx="352" cy="84" r="5" fill="#FFFFFF" opacity="0.9"/>
        <text x="364" y="88" fill="#FFFFFF" font-size="11" font-weight="600">?</text>
      </g>
    </svg>`,
  fvg_retest: `
    <svg viewBox="0 0 440 190" class="w-full h-auto">
      <rect x="145" y="92" width="235" height="26" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>
      <text x="275" y="109" fill="#A1A1AA" font-size="10">Fair Value Gap (FVG)</text>
      <g stroke-width="1.5">
        <line x1="65" y1="130" x2="65" y2="165" stroke="#71717A"/><rect x="59" y="138" width="12" height="18" fill="#3F3F46"/>
        <line x1="100" y1="118" x2="100" y2="156" stroke="#E4E4E7"/><rect x="94" y="122" width="12" height="26" fill="#E4E4E7"/>
        <line x1="135" y1="84" x2="135" y2="132" stroke="#F4F4F5"/><rect x="129" y="88" width="12" height="36" fill="#F4F4F5"/>
        <line x1="170" y1="54" x2="170" y2="96" stroke="#F4F4F5"/><rect x="164" y="60" width="12" height="32" fill="#F4F4F5"/>
        <line x1="205" y1="40" x2="205" y2="76" stroke="#E4E4E7"/><rect x="199" y="48" width="12" height="20" fill="#E4E4E7"/>
        <line x1="240" y1="56" x2="240" y2="92" stroke="#71717A"/><rect x="234" y="62" width="12" height="22" fill="#3F3F46"/>
        <line x1="275" y1="74" x2="275" y2="112" stroke="#71717A"/><rect x="269" y="82" width="12" height="20" fill="#3F3F46"/>
        <circle cx="275" cy="105" r="5" fill="#FFFFFF" opacity="0.9"/>
        <text x="287" y="109" fill="#FFFFFF" font-size="11" font-weight="600">?</text>
      </g>
    </svg>`,
};

const SEED_DATA = {
  config: {
    referralUrl: 'https://broker-partner.example/ref/dzeard',
    vipTelegramUrl: 'https://t.me/+dzeard-vip-placeholder',
    minDeposit: 10,
  },
  session: {
    loggedInEmail: null,
  },
  mentors: [
    {
      id: 'cls-baron',
      name: 'Baron',
      role: 'Founder',
      title: 'Kelas SMC dan Struktur Pasar',
      module: 'SMC & Teknikal',
      sessions: '12 Video',
      members: 142,
      initials: 'BR',
      image: 'assets/images/kelas-baron.jpg',
    },
    {
      id: 'cls-yoga',
      name: 'Yoga',
      role: 'Mentor Under-IB',
      title: 'Fundamental dan Pembacaan News',
      module: 'Fundamental & News',
      sessions: '8 Video',
      members: 84,
      initials: 'YG',
      image: 'assets/images/kelas-yoga.jpg',
    },
    {
      id: 'cls-ilham',
      name: 'Ilham',
      role: 'Mentor Under-IB',
      title: 'Manajemen Risiko dan Kalkulasi Lot',
      module: 'Risk & Psikologi',
      sessions: '6 Video',
      members: 63,
      initials: 'IL',
      image: 'assets/images/kelas-ilham.jpg',
    },
    {
      id: 'cls-mentor4',
      name: 'Tim Dzeard',
      role: 'Sesi Diskusi',
      title: 'Psikologi Eksekusi dan Jurnal Trade',
      module: 'Risk & Psikologi',
      sessions: '5 Video',
      members: 39,
      initials: 'DZ',
      image: 'assets/images/kelas-04.jpg',
    },
    {
      id: 'cls-baron-2',
      name: 'Baron',
      role: 'Founder',
      title: 'Liquidity Sweep dan Order Block',
      module: 'SMC & Teknikal',
      sessions: '9 Video',
      members: 118,
      initials: 'BR',
      image: 'assets/images/kelas-baron.jpg',
    },
    {
      id: 'cls-yoga-2',
      name: 'Yoga',
      role: 'Mentor Under-IB',
      title: 'Korelasi DXY, US10Y dan XAUUSD',
      module: 'Fundamental & News',
      sessions: '7 Video',
      members: 71,
      initials: 'YG',
      image: 'assets/images/kelas-yoga.jpg',
    },
    {
      id: 'cls-ilham-2',
      name: 'Ilham',
      role: 'Mentor Under-IB',
      title: 'Position Sizing dan Disiplin R:R',
      module: 'Risk & Psikologi',
      sessions: '6 Video',
      members: 55,
      initials: 'IL',
      image: 'assets/images/kelas-ilham.jpg',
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
        a: 'Ya. Halaman Blog & News, Kalkulator Lot XAUUSD (2 vs 3 desimal), dan Kuis Analisa terbuka gratis tanpa perlu login.',
      },
      {
        q: 'Apakah website ini aman dari serangan siber atau penyusupan judol?',
        a: 'Arsitektur produksi Dzeard memakai Next.js, database terisolasi, dan Cloudflare WAF (bukan WordPress atau plugin PHP lawas). Seluruh akses admin dibatasi autentikasi ketat dan proteksi bot.',
      },
    ],
    akses: [
      {
        q: 'Bagaimana cara membuka seluruh materi video dan grup VIP?',
        a: 'Daftar lewat tautan referral broker resmi Dzeard, selesaikan KYC, lakukan deposit minimal $10 di akun pribadimu, lalu kirim UID broker di halaman Akses. Admin memvalidasi manual lalu membuka seluruh akses akun.',
      },
      {
        q: 'Apakah deposit $10 tersebut dibayarkan ke Dzeard?',
        a: 'Tidak. Dana sepenuhnya tetap berada di akun trading pribadimu. Deposit minimal $10 hanya menjadi syarat aktivasi keanggotaan belajar.',
      },
      {
        q: 'Berapa lama proses verifikasi unlock oleh admin?',
        a: 'Proses pengecekan dilakukan manual melalui dashboard broker pada jam operasional tim admin.',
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
      brokerUid: '8829410',
      depositUsd: 50,
      status: 'UNLOCKED',
      submittedAt: '2026-12-20',
    },
    {
      id: 'm-2',
      name: 'Nadia Putri',
      email: 'nadia@example.com',
      brokerUid: '9104432',
      depositUsd: 10,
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
  quizzes: [
    {
      id: 'q-1',
      type: 'Teknikal: SMC',
      chartKey: 'sweep_bull',
      question: 'Harga menyapu liquidity bawah (equal lows), lalu menutup candle impulsif naik menembus minor high (BOS). Bias paling logis?',
      options: ['Buy (tunggu retracement)', 'Sell (kejar breakdown)'],
      correctIndex: 0,
      explanation: 'Sweep di bawah equal lows diikuti penutupan bullish (BOS) menandakan likuiditas sell-side telah diambil. Entry sabar di area retracement dengan SL di bawah swing sweep.'
    },
    {
      id: 'q-2',
      type: 'Teknikal: SMC',
      chartKey: 'sweep_bear',
      question: 'Terjadi spike panjang di atas equal highs lalu langsung kembali turun dan mematahkan minor low (MSS). Apa skenario utamanya?',
      options: ['Buy (expect breakout lanjut)', 'Sell (retest area atas)'],
      correctIndex: 1,
      explanation: 'Sumbu panjang di atas equal highs yang gagal bertahan lalu mematahkan minor low menunjukkan buy-side liquidity telah disapu. Area suplai atas menjadi kandidat retest sell.'
    },
    {
      id: 'q-3',
      type: 'Teknikal: SMC',
      chartKey: 'fvg_retest',
      question: 'Setelah rally impulsif meninggalkan Fair Value Gap (FVG) bersih, harga mulai melandai turun masuk ke dalam area tersebut.',
      options: ['Pantau konfirmasi Buy di FVG', 'Panic Sell sebelum tutup gap'],
      correctIndex: 0,
      explanation: 'Dalam struktur bullish yang jelas, pullback terukur ke area FVG sering menjadi zona mitigasi institusi. Tetap tunggu konfirmasi candle kecil dan SL di bawah swing valid.'
    },
    {
      id: 'q-4',
      type: 'Fundamental: NFP',
      meta: { title: 'US Non-Farm Payrolls (NFP)', currency: 'USD', actual: '265K', forecast: '175K', previous: '160K' },
      question: 'Data NFP AS dirilis jauh di atas ekspektasi pasar. Efek awal yang paling umum terhadap USD dan Emas (XAUUSD)?',
      options: ['USD menguat, emas cenderung tertekan', 'USD melemah, emas otomatis naik'],
      correctIndex: 0,
      explanation: 'Pasar tenaga kerja yang solid mengurangi urgensi pemangkasan suku bunga The Fed, sehingga cenderung mendorong yield & USD naik serta memberi tekanan awal pada XAUUSD.'
    },
    {
      id: 'q-5',
      type: 'Fundamental: CPI',
      meta: { title: 'US Core CPI (YoY)', currency: 'USD', actual: '2.6%', forecast: '3.0%', previous: '3.1%' },
      question: 'Core CPI AS dirilis lebih rendah dari forecast pasar. Respon awal yang paling sering muncul di pasar?',
      options: ['Ekspektasi rate cut naik, emas mendapat dukungan', 'USD menguat tajam tanpa alasan'],
      correctIndex: 0,
      explanation: 'Inflasi yang melandai membuka ruang bagi The Fed untuk lebih dovish. Yield obligasi dan DXY biasanya melemah, memberi dukungan pada XAUUSD.'
    },
    {
      id: 'q-6',
      type: 'Fundamental: Risk',
      meta: { title: 'Aturan Ukuran Posisi', currency: 'RISK', actual: '2.0%', forecast: '$1,000', previous: '1.00 lot?' },
      question: 'Modal $1,000 dengan risiko maksimal 2% ($20). Jika SL XAUUSD 2 desimal berjarak 200 pips ($200/lot), ukuran lot paling tepat?',
      options: ['0.01 lot', '0.10 lot'],
      correctIndex: 0,
      explanation: 'Rumus: Risk ($) / (SL pips x nilai pip per lot) = $20 / (200 x $10) = 0.01 lot. Menggunakan 0.10 lot berarti merisikokan $200 (20% modal).'
    },
  ]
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
