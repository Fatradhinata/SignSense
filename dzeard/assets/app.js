// Shared UI chrome (Wealth Club floating pill navbar + clean footer) for Dzeard
function renderHeader(activePage) {
  const store = loadStore();
  const member = getCurrentMember(store);

  const navItems = [
    { href: 'materi.html', label: 'Materi', key: 'materi' },
    { href: 'tools.html', label: 'Tools', key: 'tools' },
    { href: 'news.html', label: 'News', key: 'news' },
    { href: 'chart.html', label: 'Chart', key: 'chart' },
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
    <header id="top-nav" class="nav-pill-shell fixed inset-x-0 top-0 z-50 w-full border-b border-transparent bg-transparent transition-all duration-300">
      <canvas id="nav-silk-canvas" aria-hidden="true" class="silk-nav-canvas"></canvas>
      <div id="nav-scroll-progress" class="nav-scroll-progress"></div>
      <div class="relative z-10 mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:h-16 md:px-8">
        <a href="index.html" class="flex items-center text-[14px] font-semibold tracking-[0.22em] text-white">
          <span>DZEARD</span>
        </a>

        <nav class="hidden items-center gap-7 text-[13px] md:flex">
          ${desktopLinks}
        </nav>

        <div class="flex items-center gap-3">
          <a href="akses.html" class="hidden text-[13px] text-zinc-300 transition hover:text-white sm:inline-flex">${member ? (member.status === 'UNLOCKED' ? 'Verified' : 'Pending') : 'Masuk'}</a>
          <a href="akses.html" class="rounded-xl border border-white/25 bg-black/75 px-4 py-1.5 text-[13px] font-medium text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] transition hover:border-white/50 hover:bg-white hover:text-black">
            ${member ? 'Akun' : 'Gabung'}
          </a>
          <button id="mobile-menu-btn" aria-label="Menu" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-300 hover:bg-white/[0.08] md:hidden">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" class="relative z-10 hidden border-t hairline bg-[#080808]/95 px-5 pb-4 pt-1 backdrop-blur-xl md:hidden">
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

  // Mount ultra-light WebGL silk inside navbar (visible when scrolled or on inner pages)
  const navCanvas = document.getElementById('nav-silk-canvas');
  if (navCanvas) {
    if (activePage !== 'home') document.body.classList.add('is-scrolled');
    mountSilkWebGL(navCanvas, { isActive: () => document.body.classList.contains('is-scrolled') });
  }
}

// Ultra-lightweight WebGL monochrome silk cloth shader (zero Three.js, GPU accelerated, ~60fps low CPU)
function mountSilkWebGL(canvas, opts) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const vsSrc = `
    attribute vec2 aPos;
    void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
  `;
  const fsSrc = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;

    void main() {
      vec2 uv = gl_FragCoord.xy / uRes;
      vec2 p = uv * 2.0 - 1.0;
      p.x *= uRes.x / max(uRes.y, 1.0);

      float t = uTime * 0.22;
      // Domain-warped layered sine folds creating smooth silk cloth sweeps
      float w1 = sin(p.x * 1.35 + p.y * 0.9 + t * 1.1) * 0.45;
      float w2 = cos(p.y * 1.8 - p.x * 0.7 - t * 0.85) * 0.35;
      float warp = sin((p.x + w1) * 2.1 - (p.y + w2) * 1.65 + t * 0.7);
      float fold = sin(warp * 2.4 + p.x * 1.1 - t * 0.55);

      // Specular silk ridge highlight in obsidian -> graphite -> soft silver
      float sheen = smoothstep(-0.35, 0.95, fold);
      float ridge = pow(max(0.0, sheen), 2.4);
      float edgeFade = smoothstep(1.9, 0.15, length(uv * 2.0 - 1.0));

      float lum = 0.02 + sheen * 0.14 + ridge * 0.24;
      lum *= (0.55 + edgeFade * 0.45);
      // Slight cool-silver tint on bright ridges for luxury satin feel
      vec3 col = vec3(lum * 0.98, lum * 0.99, lum * 1.03);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isActive = (opts && opts.isActive) ? opts.isActive : () => true;

  function resize() {
    // Low internal resolution + CSS blur = buttery 60fps silk with tiny GPU load
    const rect = canvas.getBoundingClientRect();
    const scale = 0.42;
    canvas.width = Math.max(120, Math.round(rect.width * scale));
    canvas.height = Math.max(48, Math.round(rect.height * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
  }

  resize();
  gl.uniform1f(uTime, 1.2);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

  let rafId = null;
  function tick(now) {
    if (isActive()) {
      gl.uniform1f(uTime, now * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    rafId = window.requestAnimationFrame(tick);
  }

  if (!reduced) rafId = window.requestAnimationFrame(tick);

  let tmr;
  window.addEventListener('resize', () => {
    clearTimeout(tmr);
    tmr = setTimeout(() => { resize(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }, 120);
  });

  return { stop: () => { if (rafId) cancelAnimationFrame(rafId); } };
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
          <a href="news.html" class="hover:text-zinc-300">News</a>
          <a href="chart.html" class="hover:text-zinc-300">Chart</a>
          <a href="blog.html" class="hover:text-zinc-300">Artikel</a>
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
