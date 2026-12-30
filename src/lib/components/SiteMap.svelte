<script>
  import { onMount } from 'svelte';

  let { lang } = $props();
  const t = (en, id) => (lang === 'id' ? id : en);

  const P1 = [[150, 120], [790, 120], [790, 610], [690, 610], [690, 720], [150, 720]];
  const P2 = [[236, 214], [598, 214], [598, 470], [520, 470], [520, 640], [236, 640]];
  const cx = 430;
  const cy = 400;

  const inside = (p, x, y) => {
    let r = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [a, b] = p[i];
      const [c, d] = p[j];
      if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) r = !r;
    }
    return r;
  };
  const rad = (a) => 205 + 78 * Math.cos(a - 0.12) + 16 * Math.sin(3 * a + 0.6) + 11 * Math.cos(5 * a);
  const sc = (y) => 0.2 + 0.8 * Math.pow((y - 2014) / 12, 0.85);
  const cut = (x, y) => Math.hypot(x - cx, y - cy) / rad(Math.atan2(y - cy, x - cx));
  const blob = (k) => {
    let d = '';
    for (let i = 0; i < 72; i++) {
      const a = (i * Math.PI) / 36;
      const r = rad(a) * k;
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  };

  const cells = [];
  for (let x = 140; x < 800; x += 9) for (let y = 110; y < 720; y += 9) cells.push([cut(x, y), inside(P2, x, y)]);
  const share = (k) => {
    let n = 0;
    let o = 0;
    for (const [c, p] of cells)
      if (c < k) {
        n++;
        if (!p) o++;
      }
    return n ? Math.round((o / n) * 100) : 0;
  };
  const cross = (() => {
    let y = 2014;
    while (share(sc(y)) < 1 && y < 2026) y += 0.1;
    return y;
  })();

  // Fixed seed so the prerendered forest matches the hydrated one.
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const trees = [];
  for (let i = 0; i < 620; i++) {
    const x = 20 + rnd() * 860;
    const y = 50 + rnd() * 745;
    if (Math.abs(x - 125) < 42 || (Math.abs(x - 415) < 30 && y > 400)) continue;
    trees.push({ x, y, s: 5 + rnd() * 6, fill: ['#2F6B50', '#3C7D5E', '#28594A', '#4B8C69'][i % 4], cut: cut(x, y) });
  }

  let on = $state({ iup: true, ppkh: true, land: true });
  let pin = $state(null);
  let year = $state(2026);
  let playing = $state(false);
  let raf = 0;
  let svg;

  const k = $derived(sc(year));
  const shown = $derived(Math.floor(year));
  const reading = $derived.by(() => {
    const o = share(k);
    const { iup, ppkh, land } = on;
    if (pin) {
      const a = inside(P1, ...pin);
      const b = inside(P2, ...pin);
      const c = cut(...pin) < k;
      if (!a) return c ? t('Cleared, and outside the mining licence.', 'Sudah dibuka, dan di luar izin tambang.') : t('This point is outside the mining licence. Work here needs another basis.', 'Titik ini di luar izin tambang. Kegiatan di sini butuh dasar lain.');
      if (c && !b) return t('This point is cleared and licensed for mining, but has no forest approval. When was it cleared, and on what basis?', 'Titik ini sudah dibuka dan masuk izin tambang, tetapi tidak punya persetujuan kawasan hutan. Kapan dibuka, dan apa dasarnya?');
      if (c) return t('Licence, forest approval and clearing agree at this point.', 'Izin tambang, persetujuan kawasan hutan, dan bukaan sejalan di titik ini.');
      return b ? t('Approved, but not yet cleared. Record its condition before work begins.', 'Sudah disetujui, tetapi belum dibuka. Catat kondisinya sebelum pekerjaan dimulai.') : t('Licensed for mining, still forest. Clearing it now would open a gap.', 'Masuk izin tambang, tetapi masih hutan. Membukanya sekarang akan menimbulkan celah.');
    }
    if (!land) return t('On paper, both approvals are in place. Nobody has looked at the ground yet.', 'Di atas kertas, kedua persetujuan sudah ada. Kondisi lapangannya belum dilihat.');
    if (!ppkh) return t('Read only the licence and everything looks in order. The gap has disappeared.', 'Kalau hanya membaca izin tambang, semuanya tampak beres. Celahnya tidak terlihat.');
    if (o < 1) return t(`${shown}: all clearing is inside the forest approval.`, `${shown}: semua bukaan masih di dalam persetujuan kawasan hutan.`);
    return t(`${shown}: ${o}% of the clearing is outside the forest approval. The date matters as much as the area.`, `${shown}: ${o}% bukaan berada di luar persetujuan kawasan hutan. Tanggalnya sama penting dengan luasnya.`);
  });

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    playing = false;
  };
  const play = () => {
    if (raf) return stop();
    pin = null;
    if (year >= 2025.95) year = 2014;
    const y0 = year;
    const t0 = performance.now();
    const duration = (2026 - y0) * 420;
    playing = true;
    const frame = (now) => {
      year = Math.min(2026, y0 + ((now - t0) / duration) * (2026 - y0));
      if (year < 2026) raf = requestAnimationFrame(frame);
      else stop();
    };
    raf = requestAnimationFrame(frame);
  };

  const toggle = (name) => {
    on[name] = !on[name];
    pin = null;
  };
  const point = (e) => {
    const m = svg.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    pin = [Math.round(p.x), Math.round(p.y)];
    stop();
  };
  const move = (e) => {
    const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    if (e.key === 'Escape') pin = null;
    else if (!d) return;
    else {
      e.preventDefault();
      pin = pin ? [Math.max(10, Math.min(890, pin[0] + d[0])), Math.max(60, Math.min(790, pin[1] + d[1]))] : [640, 350];
    }
    stop();
  };

  onMount(() => {
    let observer;
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
      // Wait at the first year so the clearing does not jump back when playback starts.
      year = 2014;
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          observer.disconnect();
          if (!raf) play();
        },
        { threshold: 0.6 }
      );
      observer.observe(svg);
    }
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(raf);
    };
  });

  const river = 'M60 830C120 700 60 610 120 520C170 440 90 330 150 230C190 160 170 90 210 0';
  const road = 'M430 400C420 520 380 600 420 690C440 740 430 790 440 840';
</script>

<div class="map">
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <svg bind:this={svg} onclick={point} onkeydown={move} id="site" viewBox="0 40 900 760" preserveAspectRatio="xMidYMid meet" tabindex="0" role="application" aria-label={t('Site map, illustration. Click a point, or use the arrow keys, to check it against the licence and the forest approval.', 'Peta lokasi, ilustrasi. Klik satu titik, atau gunakan tombol panah, untuk mengeceknya terhadap izin tambang dan persetujuan kawasan hutan.')}>
    <defs>
      <mask id="gm"><rect width="900" height="840" fill="#fff" /><path d="M236 214L598 214L598 470L520 470L520 640L236 640Z" fill="#000" /></mask>
      <pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#D0633A" /><path d="M0 0V12" stroke="#F0A27F" stroke-width="4" /></pattern>
    </defs>
    <path d={river} fill="none" stroke="#3F7F8A" stroke-width="13" stroke-linecap="round" />
    <path d={river} fill="none" stroke="#6FA9AF" stroke-width="3" transform="translate(-3 0)" />
    <g>
      {#each trees as tree}
        <g style:display={on.land && tree.cut < k + 0.03 ? 'none' : null}>
          <ellipse cx={(tree.x + 3).toFixed(0)} cy={(tree.y + 4).toFixed(0)} rx={tree.s.toFixed(1)} ry={(tree.s * 0.8).toFixed(1)} fill="#0F2320" opacity=".55" />
          <circle cx={tree.x.toFixed(0)} cy={tree.y.toFixed(0)} r={tree.s.toFixed(1)} fill={tree.fill} />
          <circle cx={(tree.x - tree.s * 0.3).toFixed(1)} cy={(tree.y - tree.s * 0.3).toFixed(1)} r={(tree.s * 0.4).toFixed(1)} fill="#7FB58F" opacity=".5" />
        </g>
      {/each}
    </g>
    <path d={road} fill="none" stroke="#C9A27E" stroke-width="9" />
    <path d={road} fill="none" stroke="#6E4B36" stroke-width="2" stroke-dasharray="10 8" />
    <g class={{ off: !on.land }}>
      <path fill="#A8623F" d={blob(k)} />
      <path fill="#8F4F31" d={blob(k * 0.72)} />
      <path fill="#74402A" d={blob(k * 0.48)} />
      <path fill="#5C3223" d={blob(k * 0.26)} />
    </g>
    <g class={{ off: !(on.ppkh && on.land) }}><path d={blob(k)} fill="url(#h)" mask="url(#gm)" /></g>
    <g class={{ off: !on.iup }}>
      <path d="M150 120L790 120L790 610L690 610L690 720L150 720Z" fill="none" stroke="#E5CDA9" stroke-width="4.5" />
      <text x="168" y="106" fill="#E5CDA9">{t('Mining licence (IUP)', 'Izin tambang (IUP)')}</text>
    </g>
    <g class={{ off: !on.ppkh }}>
      <path d="M236 214L598 214L598 470L520 470L520 640L236 640Z" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 9" />
      <text x="250" y="198" fill="#fff">{t('Forest approval (PPKH)', 'Kawasan hutan (PPKH)')}</text>
    </g>
    <g id="pin" class={{ off: !pin }} transform={pin ? `translate(${pin})` : undefined}><circle r="24" fill="#ffffff33" /><path d="M0 0C-7 -16 -17 -24 -17 -38A17 17 0 1 1 17 -38C17 -24 7 -16 0 0Z" fill="#fff" stroke="#142A27" stroke-width="3" /><circle cy="-38" r="6.5" fill="#D0633A" /></g>
  </svg>
  <div class="panel">
    <div class="time">
      <button id="play" type="button" aria-label={playing ? t('Pause animation', 'Jeda animasi') : t('Play animation', 'Putar animasi')} onclick={play}><svg viewBox="0 0 20 20" aria-hidden="true"><path d={playing ? 'M4 2H8V18H4ZM12 2H16V18H12Z' : 'M5 2L18 10L5 18Z'} fill="#142A27" /></svg></button>
      <output id="yr" for="year">{shown}</output>
      <input id="year" type="range" min="2014" max="2026" step="0.1" value={year} style:--x="{((cross - 2014) / 12) * 100}%" aria-label={t('Year', 'Tahun')} aria-valuetext={shown} oninput={(e) => { stop(); year = +e.currentTarget.value; }}>
    </div>
    <p class="read" id="read" aria-live="polite">{#key reading}<span class="fresh" style="display:block">{reading}</span>{/key}</p>
    <div class="keys">
      <button id="k-iup" type="button" aria-pressed={on.iup} onclick={() => toggle('iup')}><i style="color:#E5CDA9"></i>{t('Mining licence', 'Izin tambang')}</button>
      <button id="k-ppkh" type="button" aria-pressed={on.ppkh} onclick={() => toggle('ppkh')}><i style="color:#fff;border-top-style:dashed"></i>{t('Forest approval', 'Persetujuan kawasan hutan')}</button>
      <button id="k-land" type="button" aria-pressed={on.land} onclick={() => toggle('land')}><i style="color:#D0633A;border-top-width:12px"></i>{t('Cleared land', 'Bukaan lahan')}</button>
    </div>
    <p class="hint">{t('Illustration, not a real site. Drag the year, switch lines off, or click a point on the map to check it.', 'Ilustrasi, bukan lokasi nyata. Geser tahunnya, matikan garisnya, atau klik satu titik di peta untuk mengeceknya.')}</p>
  </div>
</div>
