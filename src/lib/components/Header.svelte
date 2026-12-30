<script>
  import { remember } from '#lib/i18n.svelte.js';
  import { localize } from '#lib/paths.js';

  let { lang, path } = $props();
  let open = $state(false);
  let menu;
  let scrollY = $state(0);

  const id = $derived(lang === 'id');
  const links = $derived(
    [
      ['/services', 'Services', 'Layanan'],
      ['/team', 'Team', 'Tim'],
      ['/insights', 'Insights', 'Wawasan'],
      ['/tools', 'Tools', 'Alat bantu'],
      ['/about', 'About', 'Tentang kami'],
      ['/contact', 'Contact', 'Kontak']
    ].map(([to, en, local]) => ({ to, href: localize(lang, to), label: id ? local : en }))
  );
  const wa = $derived(
    'https://wa.me/6287885261625?text=' +
      encodeURIComponent(
        id
          ? 'Halo Atmavara Law Firm, saya ingin menjadwalkan konsultasi awal gratis.'
          : 'Hello Atmavara Law Firm, I would like to book a free first consultation.'
      )
  );

  const dismiss = (e) => {
    if (open && (!menu.contains(e.target) || e.target.closest('a'))) open = false;
  };
  const onkey = (e) => {
    if (open && e.key === 'Escape') {
      open = false;
      menu?.querySelector('summary')?.focus();
    }
  };
</script>

<svelte:window bind:scrollY />
<svelte:document onclick={dismiss} onkeydown={onkey} />

<header class={['head', { front: path === '/', clear: path === '/' && !open && scrollY < 32 }]}>
  <a class="logo" href={localize(lang, '/')}>
    <img src="/img/mark.png" alt="" width="536" height="364">
    <span>Atmavara <span>Law Firm</span></span>
  </a>
  <nav aria-label={id ? 'Utama' : 'Main'}>
    {#each links as l (l.to)}
      <a href={l.href} aria-current={path === l.to ? 'page' : l.to === '/insights' && path.startsWith('/article-') ? 'location' : undefined}>{l.label}</a>
    {/each}
  </nav>
  <div class="lang" role="group" aria-label={id ? 'Pilih bahasa' : 'Language'}>
    <a href={localize('en', path)} hreflang="en" aria-current={id ? undefined : 'true'} data-sveltekit-noscroll onclick={() => remember('en')}>EN</a>
    <a href={localize('id', path)} hreflang="id" aria-current={id ? 'true' : undefined} data-sveltekit-noscroll onclick={() => remember('id')}>ID</a>
  </div>
  <a class="btn consultation" href={wa} target="_blank" rel="noopener">{id ? 'Konsultasi gratis' : 'Free consultation'}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.4"/></svg></a>
  <details class="mnu" bind:open bind:this={menu}>
    <summary aria-label={open ? (id ? 'Tutup menu' : 'Close menu') : 'Menu'}>
      <svg width="26" height="22" viewBox="0 0 26 22" fill="none" aria-hidden="true"><path d={open ? 'M5 3 21 19M5 19 21 3' : 'M1 7H25M1 15H25'} stroke="currentColor" stroke-width="1.5"/></svg>
    </summary>
    <div>
      {#each links as l (l.to)}
        <a href={l.href} aria-current={path === l.to ? 'page' : undefined}>{l.label}</a>
      {/each}
      <a class="btn lt" href={wa} target="_blank" rel="noopener">{id ? 'Konsultasi awal gratis' : 'Free first consultation'}</a>
    </div>
  </details>
</header>
