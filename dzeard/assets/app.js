// Shared UI chrome (navbar, mobile menu, fade-up observer, toast) for Dzeard
function renderHeader(activePage) {
  const store = loadStore();
  const member = getCurrentMember(store);

  const navItems = [
    { href: 'materi.html', label: 'Materi', key: 'materi' },
    { href: 'tools.html', label: 'Tools', key: 'tools' },
    { href: 'blog.html', label: 'Blog & News', key: 'blog' },
    { href: 'index.html#ekosistem', label: 'Funded', key: 'funded', locked: true },
    { href: 'index.html#ekosistem', label: 'Turnamen', key: 'turnamen', locked: true },
  ];

  const desktopLinks = navItems.map((item) => {
    const isActive = activePage === item.key;
    const base = item.locked
      ? 'flex items-center gap-1.5 text-zinc-500 transition hover:text-zinc-300'
      : isActive
      ? 'text-white font-medium'
      : 'text-zinc-400 transition hover:text-white';
    const lockSvg = item.locked
      ? '<svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
      : '';
    return `<a href="${item.href}" class="${base}"><span>${item.label}</span>${lockSvg}</a>`;
  }).join('');

  const mobileLinks = navItems.map((item) => {
    const lockSvg = item.locked ? ' · Segera' : '';
    const color = item.locked ? 'text-zinc-500' : (activePage === item.key ? 'text-white font-medium' : 'text-zinc-300');
    return `<a href="${item.href}" class="block border-b hairline py-3.5 text-[15px] ${color}">${item.label}${lockSvg}</a>`;
  }).join('');

  const rightCta = member
    ? `<a href="akses.html" class="hidden sm:inline-flex items-center gap-2 rounded-full border hairline-strong bg-white/[0.04] px-4 py-1.5 text-[12px] text-zinc-200 transition hover:bg-white/[0.08]">
        <span class="h-1.5 w-1.5 rounded-full ${member.status === 'UNLOCKED' ? 'bg-white' : 'bg-zinc-500'}"></span>
        <span>${member.status === 'UNLOCKED' ? 'Verified' : 'Pending'}</span>
      </a>`
    : `<a href="akses.html" class="hidden sm:inline-flex px-3.5 py-2 text-[13px] font-medium text-zinc-300 transition hover:text-white">Masuk</a>`;

  const el = document.getElementById('site-header');
  if (!el) return;
  el.innerHTML = `
    <header class="sticky top-0 z-40 border-b hairline bg-[#080808]/85 backdrop-blur-xl">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-6">
        <a href="index.html" class="flex items-center gap-2.5 text-[15px] font-semibold tracking-[0.22em] text-white">
          <span class="flex h-6 w-6 items-center justify-center border hairline-strong bg-white text-[11px] font-bold tracking-normal text-black">D</span>
          <span>DZEARD</span>
        </a>

        <nav class="hidden items-center gap-7 text-[13px] md:flex">
          ${desktopLinks}
        </nav>

        <div class="flex items-center gap-2.5">
          <a href="admin.html" class="hidden lg:inline-flex px-2.5 py-1.5 text-[12px] text-zinc-500 transition hover:text-zinc-200">Admin</a>
          ${rightCta}
          <a href="akses.html" class="rounded-full bg-white px-4 py-2 text-[13px] font-medium text-black transition hover:bg-zinc-200 active:scale-[0.98]">
            ${member ? 'Akun' : 'Buka Akses'}
          </a>
          <button id="mobile-menu-btn" aria-label="Menu" class="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border hairline text-zinc-300 md:hidden">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" class="hidden border-t hairline bg-[#0a0a0a] px-5 pb-5 pt-1 md:hidden">
        ${mobileLinks}
        <a href="admin.html" class="block border-b hairline py-3.5 text-[15px] text-zinc-400">Admin CMS &amp; Unlock</a>
        <div class="mt-4 flex gap-2.5">
          <a href="akses.html" class="w-full rounded-full bg-white py-2.5 text-center text-[13px] font-medium text-black">
            ${member ? 'Status Keanggotaan' : 'Daftar / Buka Akses'}
          </a>
        </div>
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
