<script>
  import { page } from '$app/state';
  import { i18n } from '#lib/i18n.svelte.js';
  import { localize } from '#lib/paths.js';

  let { status = 404, message = '' } = $props();

  const id = $derived(i18n.isId);
  const t = (en, local) => (id ? local : en);
  const is404 = $derived(status === 404);
  const link = (p) => localize(i18n.lang, p);

  const landmarks = [
    { path: '/', x: 148, y: 148, code: '01', en: 'Home', id: 'Beranda', descEn: 'Overview & interactive hero', descId: 'Ringkasan & hero interaktif' },
    { path: '/services', x: 372, y: 118, code: '02', en: 'Services', id: 'Layanan', descEn: 'Ten practice areas', descId: 'Sepuluh bidang layanan' },
    { path: '/tools', x: 256, y: 274, code: '03', en: 'Tools', id: 'Alat bantu', descEn: 'Readiness test, risk chain & checklists', descId: 'Uji kesiapan, rantai risiko & daftar periksa' },
    { path: '/contact', x: 454, y: 242, code: '04', en: 'Contact', id: 'Kontak', descEn: 'Speak directly with a partner', descId: 'Bicara langsung dengan partner' }
  ];

  const allPages = [
    ...landmarks,
    { path: '/team', en: 'Team', id: 'Tim', descEn: 'Erwin & Pramudya profiles', descId: 'Profil Erwin & Pramudya' },
    { path: '/insights', en: 'Insights', id: 'Wawasan', descEn: 'Practical legal notes', descId: 'Catatan hukum praktis' },
    { path: '/about', en: 'About', id: 'Tentang kami', descEn: 'Firm principles & name', descId: 'Prinsip kerja & arti nama' },
    { path: '/legal', en: 'Legal', id: 'Hukum & Privasi', descEn: 'Privacy, terms & disclaimer', descId: 'Privasi, ketentuan & sangkalan' },
    { path: '/article-inspection-minutes', en: 'Six checks before signing inspection minutes', id: 'Enam hal sebelum tanda tangan berita acara', descEn: 'Mining insight article', descId: 'Artikel wawasan tambang' },
    { path: '/article-permit-and-clearing', en: 'The permit exists. Why is clearing still a problem?', id: 'Izinnya ada. Kenapa bukaan masih bermasalah?', descEn: 'Mining & forestry article', descId: 'Artikel tambang & kehutanan' },
    { path: '/article-before-you-buy', en: 'Before you buy a company, read what comes with it', id: 'Sebelum membeli perusahaan, baca yang terbawa', descEn: 'Corporate M&A article', descId: 'Artikel korporasi & M&A' }
  ];

  let query = $state('');
  let pin = $state({ x: 320, y: 204 });
  let svgEl;

  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allPages.slice(0, 6);
    return allPages.filter((p) =>
      [p.en, p.id, p.descEn, p.descId, p.path].some((s) => s.toLowerCase().includes(q))
    );
  });

  const nearest = $derived.by(() => {
    let best = landmarks[0];
    let bestDist = Infinity;
    for (const lm of landmarks) {
      const d = Math.hypot(lm.x - pin.x, lm.y - pin.y);
      if (d < bestDist) {
        bestDist = d;
        best = lm;
      }
    }
    return bestDist < 72 ? best : null;
  });

  const onMapClick = (e) => {
    if (!svgEl) return;
    const m = svgEl.getScreenCTM();
    if (!m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    pin = {
      x: Math.round(Math.max(24, Math.min(556, pt.x))),
      y: Math.round(Math.max(24, Math.min(356, pt.y)))
    };
  };

  const onMapKey = (e) => {
    const step = { ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18] }[e.key];
    if (!step) return;
    e.preventDefault();
    pin = {
      x: Math.max(24, Math.min(556, pin.x + step[0])),
      y: Math.max(24, Math.min(356, pin.y + step[1]))
    };
  };
</script>

<section class="err">
  <div class="err-copy">
    <p class="err-code" aria-hidden="true">{status}</p>
    <h1>{is404 ? t('This coordinate is not on our map.', 'Koordinat ini tidak ada di peta kami.') : t('Something went wrong on this page.', 'Terjadi kendala saat memuat halaman ini.')}</h1>
    <p class="lead">
      {#if is404}
        {t(
          'The address you opened does not match any page on Atmavara Law Firm. Use the map to jump to a mapped area, or search below.',
          'Alamat yang Anda buka tidak cocok dengan halaman mana pun di Atmavara Law Firm. Klik titik pada peta di samping atau cari halaman di bawah.'
        )}
      {:else}
        {message || t('Please try again or return to the homepage.', 'Silakan coba lagi atau kembali ke beranda.')}
      {/if}
    </p>
    {#if is404 && page.url.pathname && page.url.pathname !== '/404'}
      <p class="err-path"><code>{page.url.pathname}</code></p>
    {/if}

    <div class="acts">
      <a class="btn lt" href={link('/')}>{t('Back to home', 'Kembali ke beranda')}</a>
      <a class="b2" href={link('/contact')}>{t('Contact a partner', 'Hubungi partner')}</a>
    </div>

    <div class="err-find">
      <label for="err-search">{t('Find a page', 'Cari halaman')}</label>
      <input
        id="err-search"
        type="search"
        bind:value={query}
        placeholder={t('e.g. mining, EPC, tools, team...', 'mis. tambang, EPC, alat bantu, tim...')}
        autocomplete="off"
      />
      <p class="sr-only" aria-live="polite">
        {filtered.length} {t('results', 'hasil')}
      </p>
      {#if filtered.length}
        <ul class="err-links">
          {#each filtered as item (item.path)}
            <li>
              <a href={link(item.path)}>
                <b>{id ? item.id : item.en}</b>
                <span>{id ? item.descId : item.descEn}</span>
              </a>
            </li>
          {/each}
        </ul>
      {:else}
        <p class="err-empty">{t('No matching page. Try another keyword or go back to Home.', 'Tidak ada halaman yang cocok. Coba kata kunci lain atau kembali ke Beranda.')}</p>
      {/if}
    </div>
  </div>

  <div class="err-map-wrap">
    <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
    <svg
      bind:this={svgEl}
      class="err-map"
      viewBox="0 0 580 380"
      fill="none"
      onclick={onMapClick}
      onkeydown={onMapKey}
      tabindex="0"
      role="application"
      aria-label={t(
        'Interactive error map. Click anywhere or use arrow keys to move the survey pin, or select a mapped landmark link.',
        'Peta interaktif halaman 404. Klik di mana saja atau gunakan tombol panah untuk memindahkan pin, atau pilih titik tujuan.'
      )}
    >
      <defs>
        <pattern id="err-grid" width="29" height="29" patternUnits="userSpaceOnUse">
          <path d="M29 0H0V29" stroke="#E5CDA9" stroke-width="0.5" opacity="0.14" />
        </pattern>
        <radialGradient id="err-bg" cx="52%" cy="48%" r="60%">
          <stop offset="0%" stop-color="#1E3B37" />
          <stop offset="100%" stop-color="#0D1E1C" />
        </radialGradient>
      </defs>

      <rect width="580" height="380" fill="url(#err-bg)" />
      <rect width="580" height="380" fill="url(#err-grid)" />

      <!-- Crop marks -->
      <path d="M18 34V18H34M546 18H562V34M562 346V362H546M34 362H18V346" stroke="#CAAE79" stroke-width="1" opacity="0.5" />

      <!-- Topographic elevation contours -->
      <path d="M40 278C96 196 190 120 318 106C438 92 508 158 536 244C554 300 492 338 386 332C258 326 112 344 40 278Z" stroke="#E5CDA9" stroke-width="0.9" opacity="0.22" />
      <path d="M84 264C128 196 208 140 314 128C414 116 474 166 498 228C512 268 462 308 378 302C276 296 154 312 84 264Z" stroke="#E5CDA9" stroke-width="0.9" opacity="0.32" />
      <path d="M132 246C166 196 226 156 310 148C388 140 436 176 454 220C468 250 426 280 364 276C284 272 190 284 132 246Z" stroke="#CAAE79" stroke-width="1" opacity="0.45" />

      <!-- Uncharted dashed zone around 404 center -->
      <path d="M276 156H372V238H276Z" stroke="#D0633A" stroke-width="1.3" stroke-dasharray="7 6" fill="#D0633A" fill-opacity="0.06" />
      <text x="324" y="198" text-anchor="middle" fill="#F0A27F" font-family="EB Garamond, Georgia, serif" font-size="22" opacity="0.85">{status}</text>
      <text x="324" y="216" text-anchor="middle" fill="#F0A27F" font-family="Inter, sans-serif" font-size="9.5" letter-spacing="0.08em" opacity="0.8">{t('UNMAPPED', 'DI LUAR PETA')}</text>

      <!-- Route connector lines -->
      <path d="M148 148L372 118L454 242L256 274Z" stroke="#E5CDA9" stroke-width="0.9" stroke-dasharray="4 6" opacity="0.35" />

      <!-- Mapped clickable landmarks -->
      {#each landmarks as lm}
        <a href={link(lm.path)} class="err-pin-link">
          <circle cx={lm.x} cy={lm.y} r="15" fill="#142A27" stroke="#E5CDA9" stroke-width="1.6" />
          <circle cx={lm.x} cy={lm.y} r="4" fill="#E5CDA9" />
          <text x={lm.x} y={lm.y - 22} text-anchor="middle" fill="#F6F0E4" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">{id ? lm.id : lm.en}</text>
        </a>
      {/each}

      <!-- Movable survey pin -->
      <g transform="translate({pin.x} {pin.y})" class="err-user-pin">
        <circle r="22" fill="#D0633A" fill-opacity="0.14" stroke="#D0633A" stroke-width="1" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#F0A27F" stroke-width="1.2" />
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#F0A27F" stroke-width="1.2" />
        <circle r="4.5" fill="#D0633A" stroke="#fff" stroke-width="1.5" />
      </g>
    </svg>

    <div class="err-readout" aria-live="polite">
      <div class="err-coords">
        <span>E {pin.x} · N {380 - pin.y}</span>
        <span>
          {#if nearest}
            {t('Near', 'Dekat')} <b>{id ? nearest.id : nearest.en}</b>
          {:else}
            {t('Outside mapped pages', 'Di luar halaman terdaftar')}
          {/if}
        </span>
      </div>
      {#if nearest}
        <a class="err-jump" href={link(nearest.path)}>{t(`Open ${nearest.en}`, `Buka ${nearest.id}`)}</a>
      {:else}
        <span class="err-hint">{t('Click any point or landmark on the map', 'Klik titik atau lokasi pada peta')}</span>
      {/if}
    </div>
  </div>
</section>
