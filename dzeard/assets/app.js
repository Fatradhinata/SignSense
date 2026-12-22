// Shared UI chrome (Wealth Club floating pill navbar + clean footer) for Dzeard
function renderHeader(activePage) {
  const store = loadStore();
  const member = getCurrentMember(store);

  const navItems = [
    { href: 'materi.html', label: 'Materi', key: 'materi' },
    { href: 'tools.html', label: 'Tools', key: 'tools' },
    { href: 'blog.html', label: 'Blog', key: 'blog' },
    { href: 'admin.html', label: 'Admin', key: 'admin' },
  ];

  const desktopLinks = navItems.map((item) => {
    const isActive = activePage === item.key;
    return `<a href="${item.href}" class="transition ${isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'}">${item.label}</a>`;
  }).join('');

  const mobileLinks = navItems.map((item) => {
    const color = activePage === item.key ? 'text-white font-medium' : 'text-zinc-300';
    return `<a href="${item.href}" class="block border-b hairline py-3.5 text-[15px] ${color}">${item.label}</a>`;
  }).join('');

  const el = document.getElementById('site-header');
  if (!el) return;
  el.innerHTML = `
    <header class="sticky top-0 z-40 px-4 pt-3.5 pb-2">
      <div class="mx-auto flex h-12 max-w-fit items-center gap-4 rounded-2xl border hairline-strong bg-[#0a0a0a]/85 px-4 shadow-2xl backdrop-blur-xl sm:gap-6 sm:px-5">
        <a href="index.html" class="flex items-center gap-2 text-[14px] font-semibold tracking-[0.2em] text-white">
          <span class="font-semibold">D</span>
          <span class="hidden sm:inline">DZEARD</span>
        </a>

        <button id="mobile-menu-btn" aria-label="Menu" class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-300 hover:bg-white/[0.06] md:hidden">
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>

        <nav class="hidden items-center gap-5 text-[13px] md:flex">
          ${desktopLinks}
        </nav>

        <div class="flex items-center gap-3 pl-1 sm:pl-2">
          <a href="akses.html" class="text-[13px] text-zinc-300 transition hover:text-white">${member ? (member.status === 'UNLOCKED' ? 'Verified' : 'Pending') : 'Masuk'}</a>
          <a href="akses.html" class="rounded-xl border border-white/25 bg-black px-3.5 py-1.5 text-[13px] font-medium text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] transition hover:border-white/50 hover:bg-white hover:text-black">
            ${member ? 'Akun' : 'Gabung'}
          </a>
        </div>
      </div>

      <div id="mobile-menu" class="mx-auto mt-2 hidden max-w-xs rounded-2xl border hairline-strong bg-[#0b0b0b]/95 px-5 pb-4 pt-1 backdrop-blur-xl md:hidden">
        ${mobileLinks}
        <a href="index.html#ekosistem" class="block border-b hairline py-3.5 text-[15px] text-zinc-500">Funded (Segera)</a>
        <a href="index.html#ekosistem" class="block py-3.5 text-[15px] text-zinc-500">Turnamen (Segera)</a>
      </div>
    </header>
  `;

  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.toggle('hidden'));
  }
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
    <footer class="border-t hairline py-12">
      <div class="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 md:flex-row md:items-center md:px-6">
        <div>
          <p class="text-[13px] font-semibold tracking-[0.22em] text-white">DZEARD</p>
          <p class="mt-2 max-w-md text-[12px] leading-relaxed text-zinc-600">
            Seluruh konten di Dzeard bersifat edukasi literasi pasar dan manajemen risiko, bukan nasihat keuangan maupun jaminan profit. Setiap keputusan transaksi menjadi tanggung jawab pribadi.
          </p>
        </div>
        <div class="flex flex-wrap gap-5 text-[12px] text-zinc-500">
          <a href="materi.html" class="hover:text-zinc-300">Materi</a>
          <a href="tools.html" class="hover:text-zinc-300">Tools</a>
          <a href="blog.html" class="hover:text-zinc-300">Blog</a>
          <a href="akses.html" class="hover:text-zinc-300">Akses Member</a>
          <a href="admin.html" class="hover:text-zinc-300">Admin</a>
          <span>© 2026 Dzeard</span>
        </div>
      </div>
    </footer>
  `;
}

function initFadeUp() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up').forEach((el) => io.observe(el));
}

function showToast(msg) {
  let t = document.getElementById('dzeard-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'dzeard-toast';
    t.className = 'fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border hairline-strong bg-[#141414] px-5 py-2.5 text-[13px] text-white shadow-2xl transition-opacity duration-200 opacity-0 pointer-events-none';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.remove('opacity-0');
  clearTimeout(window.__dzToastTimer);
  window.__dzToastTimer = setTimeout(() => t.classList.add('opacity-0'), 2600);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
