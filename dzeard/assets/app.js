// Shared UI chrome (Wealth Club floating pill navbar + clean footer) for Dzeard
function renderHeader(activePage) {
  const store = loadStore();
  const member = getCurrentMember(store);

  const navItems = [
    { href: 'materi.html', label: 'Materi', key: 'materi' },
    { href: 'tools.html', label: 'Tools', key: 'tools' },
    { href: 'jurnal.html', label: 'Jurnal', key: 'jurnal' },
    { href: 'news.html', label: 'News', key: 'news' },
    { href: 'chart.html', label: 'Chart', key: 'chart' },
    { href: 'contact.html', label: 'Contact', key: 'contact' },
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
    const scale = 0.34;
    canvas.width = Math.max(96, Math.round(rect.width * scale));
    canvas.height = Math.max(36, Math.round(rect.height * scale));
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
    <footer class="relative overflow-hidden border-t hairline bg-[#050505] pt-14">
      <div class="relative z-10 mx-auto max-w-6xl px-5 md:px-6">
        <div class="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p class="text-[13px] font-semibold tracking-[0.22em] text-white">DZEARD</p>
            <p class="mt-2.5 max-w-md text-[12px] leading-relaxed text-zinc-500">
              Seluruh konten di Dzeard bersifat edukasi literasi pasar dan manajemen risiko, bukan nasihat keuangan maupun jaminan profit. Setiap keputusan transaksi menjadi tanggung jawab pribadi.
            </p>
          </div>

          <div class="grid grid-cols-2 gap-x-10 gap-y-2.5 text-[12px] text-zinc-400 sm:grid-cols-3">
            <a href="materi.html" class="transition hover:text-white">Materi</a>
            <a href="tools.html" class="transition hover:text-white">Tools</a>
            <a href="jurnal.html" class="transition hover:text-white">Jurnal</a>
            <a href="news.html" class="transition hover:text-white">News</a>
            <a href="chart.html" class="transition hover:text-white">Chart</a>
            <a href="blog.html" class="transition hover:text-white">Artikel</a>
            <a href="contact.html" class="transition hover:text-white">Contact</a>
            <a href="akses.html" class="transition hover:text-white">Akses Member</a>
            <a href="privacy.html" class="transition hover:text-white">Privacy Policy</a>
            <a href="terms.html" class="transition hover:text-white">Terms</a>
          </div>
        </div>

        <div class="mt-10 flex flex-col justify-between gap-2 border-t hairline pt-5 text-[11px] text-zinc-600 sm:flex-row sm:items-center">
          <span>© 2026 Dzeard. Seluruh hak cipta dilindungi.</span>
          <a href="admin.html" class="transition hover:text-zinc-400">Admin</a>
        </div>
      </div>

      <!-- Random halftone dot pattern + large clean DZEARD wordmark -->
      <div class="pointer-events-none relative mt-10 flex h-[130px] w-full items-end justify-center overflow-hidden sm:h-[180px] md:h-[230px]">
        <canvas id="footer-dzeard-dots" aria-hidden="true" class="absolute inset-0 block h-full w-full"></canvas>
        <p class="relative z-10 select-none text-center font-semibold leading-[0.76] tracking-[0.06em] text-white/[0.11]" style="font-size: clamp(64px, 16.5vw, 230px);">DZEARD</p>
        <div class="absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent"></div>
      </div>
    </footer>
  `;

  mountFooterHalftone();
}

function mountFooterHalftone() {
  const canvas = document.getElementById('footer-dzeard-dots');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const W = Math.max(300, Math.round(rect.width));
    const H = Math.max(120, Math.round(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Random scattered dot / micro-dust pattern matching the hero atmosphere
    let seed = 4219;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    const count = Math.round((W * H) / 420);
    for (let i = 0; i < count; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const r = 0.6 + rand() * 1.45;
      // Slightly denser & brighter in lower-middle area, fading softly toward top edge
      const fadeY = Math.pow(y / H, 0.9);
      const alpha = (0.06 + rand() * 0.28) * (0.25 + fadeY * 0.75);
      ctx.fillStyle = `rgba(244, 244, 245, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  draw();
  let tmr;
  window.addEventListener('resize', () => {
    clearTimeout(tmr);
    tmr = setTimeout(draw, 140);
  });
}

// WebGL image hover color-reveal (monochrome default, smooth radial color + subtle ripple on hover)
function mountImageHoverColorWebGL(canvas, imgSrc, containerEl) {
  if (!canvas) return null;
  const host = containerEl || canvas.parentElement || canvas;
  const gl = canvas.getContext('webgl', { alpha: false, antialias: true, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const vsSrc = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;
  const fsSrc = `
    precision mediump float;
    uniform sampler2D uTex;
    uniform vec2 uRes;
    uniform vec2 uImgRes;
    uniform vec2 uMouse;
    uniform float uHover;
    uniform float uTime;
    varying vec2 vUv;

    vec2 coverUv(vec2 uv, vec2 res, vec2 imgRes) {
      float rs = res.x / max(res.y, 1.0);
      float is = imgRes.x / max(imgRes.y, 1.0);
      vec2 ratio = rs < is ? vec2(rs / is, 1.0) : vec2(1.0, is / rs);
      return (uv - 0.5) * ratio + 0.5;
    }

    void main() {
      vec2 uv = coverUv(vec2(vUv.x, 1.0 - vUv.y), uRes, uImgRes);
      float aspect = uRes.x / max(uRes.y, 1.0);
      vec2 diff = vUv - uMouse;
      diff.x *= aspect;
      float dist = length(diff);

      // Organic soft reveal spotlight radius
      float wave = sin(atan(diff.y, diff.x) * 5.0 + uTime * 1.6) * 0.018;
      float reveal = (1.0 - smoothstep(0.08, 0.44 + wave, dist)) * uHover;

      // Subtle tactile lens ripple when hovering
      vec2 ripple = normalize(diff + vec2(0.0001)) * sin(dist * 26.0 - uTime * 4.0) * 0.0032 * reveal;
      vec3 col = texture2D(uTex, clamp(uv + ripple, 0.0, 1.0)).rgb;

      // Default dark monochrome obsidian tone outside hover spotlight
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 mono = vec3(pow(lum, 1.15) * 0.55);

      // Bright vivid color strictly inside the radial hover spotlight
      vec3 vivid = mix(vec3(lum), col, 1.65) * 1.65;
      vec3 finalCol = mix(mono, vivid, reveal);

      // Subtle warm glow right under cursor
      finalCol += vec3(0.09, 0.08, 0.06) * reveal * (1.0 - smoothstep(0.0, 0.34, dist));

      gl_FragColor = vec4(finalCol, 1.0);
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
  const uImgRes = gl.getUniformLocation(prog, 'uImgRes');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uHover = gl.getUniformLocation(prog, 'uHover');
  const uTime = gl.getUniformLocation(prog, 'uTime');

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  // Dark pixel placeholder before image finishes loading
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([10, 10, 10, 255]));

  let imgW = 16, imgH = 9;
  let loaded = false;
  let targetMouse = { x: 0.5, y: 0.5 };
  let curMouse = { x: 0.5, y: 0.5 };
  let targetHover = 0;
  let curHover = 0;
  let rafId = null;

  function drawFrame(now) {
    if (!loaded) return;
    gl.uniform2f(uMouse, curMouse.x, curMouse.y);
    gl.uniform1f(uHover, curHover);
    gl.uniform1f(uTime, now * 0.001);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function resize() {
    // Cap internal resolution for smooth mobile GPU performance
    const scale = window.innerWidth < 768 ? 0.65 : 0.85;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(180, Math.round(rect.width * scale));
    canvas.height = Math.max(100, Math.round(rect.height * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uImgRes, imgW, imgH);
    drawFrame(performance.now());
  }

  function startLoop() {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(tick);
  }

  function tick(now) {
    curMouse.x += (targetMouse.x - curMouse.x) * 0.14;
    curMouse.y += (targetMouse.y - curMouse.y) * 0.14;
    curHover += (targetHover - curHover) * 0.1;
    drawFrame(now);

    // Stop rendering completely once pointer left and fade finished (0% idle GPU load!)
    const stillMoving = Math.abs(targetMouse.x - curMouse.x) > 0.001 || Math.abs(targetMouse.y - curMouse.y) > 0.001;
    if (targetHover === 0 && curHover < 0.004 && !stillMoving) {
      curHover = 0;
      drawFrame(now);
      rafId = null;
      return;
    }
    rafId = window.requestAnimationFrame(tick);
  }

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    imgW = img.naturalWidth || 16;
    imgH = img.naturalHeight || 9;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    loaded = true;
    resize();
  };
  img.src = imgSrc;

  function updatePointer(clientX, clientY) {
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetMouse.x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    targetMouse.y = Math.min(1, Math.max(0, 1.0 - (clientY - rect.top) / rect.height));
  }

  host.addEventListener('pointerenter', (e) => {
    targetHover = 1;
    updatePointer(e.clientX, e.clientY);
    startLoop();
  });
  host.addEventListener('pointermove', (e) => {
    targetHover = 1;
    updatePointer(e.clientX, e.clientY);
    startLoop();
  });
  host.addEventListener('pointerleave', () => {
    targetHover = 0;
    startLoop();
  });

  resize();
  let tmr;
  window.addEventListener('resize', () => {
    clearTimeout(tmr);
    tmr = setTimeout(resize, 160);
  });

  return { stop: () => { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } } };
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

// Reusable Custom Select Dropdown Component
// Usage: initCustomSelects() or enhanceCustomSelect(document.getElementById('my-select'))
function enhanceCustomSelect(selectEl) {
  if (!selectEl || selectEl.dataset.dzEnhanced === '1') return selectEl && selectEl._dzSelect || null;
  selectEl.dataset.dzEnhanced = '1';

  const wrap = document.createElement('div');
  wrap.className = 'dz-select-wrap';
  selectEl.parentNode.insertBefore(wrap, selectEl);
  wrap.appendChild(selectEl);

  // Keep native select hidden for accessibility, form validation, and value source of truth
  selectEl.classList.add('sr-only');
  selectEl.setAttribute('tabindex', '-1');

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'dz-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const labelSpan = document.createElement('span');
  labelSpan.className = 'truncate';
  const chevron = document.createElement('span');
  chevron.className = 'dz-select-chevron';
  chevron.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m6 9 6 6 6-6"/></svg>';
  trigger.appendChild(labelSpan);
  trigger.appendChild(chevron);

  const menu = document.createElement('div');
  menu.className = 'dz-select-menu';
  menu.setAttribute('role', 'listbox');

  wrap.appendChild(trigger);
  wrap.appendChild(menu);

  let isOpen = false;
  let focusIdx = -1;

  function getEnabledOptions() {
    return Array.from(menu.querySelectorAll('.dz-select-option'));
  }

  function renderOptions() {
    menu.innerHTML = '';
    const opts = Array.from(selectEl.options);
    opts.forEach((opt) => {
      if (opt.disabled && opt.hidden) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dz-select-option';
      btn.setAttribute('role', 'option');
      btn.dataset.value = opt.value;
      const isSelected = opt.value === selectEl.value;
      if (isSelected) btn.classList.add('is-selected');
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      if (opt.disabled) {
        btn.disabled = true;
        btn.style.opacity = '0.45';
        btn.style.cursor = 'not-allowed';
      }

      const txt = document.createElement('span');
      txt.className = 'truncate';
      txt.textContent = opt.textContent;
      btn.appendChild(txt);

      if (isSelected && !opt.disabled) {
        const chk = document.createElement('span');
        chk.innerHTML = '<svg class="h-3.5 w-3.5 shrink-0 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 5 5L20 7"/></svg>';
        btn.appendChild(chk);
      }

      if (!opt.disabled) {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          selectEl.value = opt.value;
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
          sync();
          close();
          trigger.focus();
        });
      }
      menu.appendChild(btn);
    });
  }

  function sync() {
    const selOpt = selectEl.options[selectEl.selectedIndex];
    const hasVal = selOpt && !(selOpt.disabled && selOpt.value === '');
    labelSpan.textContent = selOpt ? selOpt.textContent : 'Pilih';
    labelSpan.className = 'truncate ' + (hasVal ? 'text-white' : 'text-zinc-500');
    renderOptions();
  }

  function open() {
    if (isOpen) return;
    // Close any other open custom selects first
    document.querySelectorAll('.dz-select-wrap.is-open').forEach((other) => {
      if (other !== wrap && other._dzClose) other._dzClose();
    });
    isOpen = true;
    wrap.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    const items = getEnabledOptions();
    focusIdx = items.findIndex((el) => el.classList.contains('is-selected'));
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    wrap.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    getEnabledOptions().forEach((el) => el.classList.remove('is-focused'));
  }

  wrap._dzClose = close;

  trigger.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (isOpen) close();
    else open();
  });

  trigger.addEventListener('keydown', (e) => {
    const items = getEnabledOptions().filter((el) => !el.disabled);
    if (e.key === 'Escape') {
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) open();
      if (items.length) {
        focusIdx = (focusIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('is-focused', i === focusIdx));
        items[focusIdx].scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) open();
      if (items.length) {
        focusIdx = (focusIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('is-focused', i === focusIdx));
        items[focusIdx].scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'Enter' && isOpen && focusIdx >= 0 && items[focusIdx]) {
      e.preventDefault();
      items[focusIdx].click();
    }
  });

  selectEl.addEventListener('change', sync);
  if (!window.__dzSelectDocBound) {
    window.__dzSelectDocBound = true;
    document.addEventListener('click', () => {
      document.querySelectorAll('.dz-select-wrap.is-open').forEach((w) => {
        if (w._dzClose) w._dzClose();
      });
    });
  }

  const api = { sync, open, close };
  selectEl._dzSelect = api;
  sync();
  return api;
}

function initCustomSelects(selector) {
  const list = document.querySelectorAll(selector || 'select');
  list.forEach((el) => enhanceCustomSelect(el));
}
