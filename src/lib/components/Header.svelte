<script>
  import { remember } from '#lib/i18n.svelte.js';
  import { localize } from '#lib/paths.js';

  let { lang, path } = $props();
  let open = $state(false);
  let menu;

  const id = $derived(lang === 'id');
  // The 404 page has no counterpart, so its language links go home.
  const here = $derived(path === '/404' ? '/' : path);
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

<svelte:document onclick={dismiss} onkeydown={onkey} />

<header class="head">
  <a class="logo" href={localize(lang, '/')}><img src="/img/mark.png" alt="" width="536" height="364">Atmavara Law Firm</a>
  <nav aria-label={id ? 'Utama' : 'Main'}>
    {#each links as l (l.to)}
      <a href={l.href} aria-current={path === l.to ? 'page' : undefined}>{l.label}</a>
    {/each}
  </nav>
  <div class="lang" role="group" aria-label={id ? 'Pilih bahasa' : 'Language'}>
    <a href={localize('en', here)} hreflang="en" aria-current={id ? undefined : 'true'} data-sveltekit-noscroll onclick={() => remember('en')}>EN</a>
    <a href={localize('id', here)} hreflang="id" aria-current={id ? 'true' : undefined} data-sveltekit-noscroll onclick={() => remember('id')}>ID</a>
  </div>
  <a class="btn lt" href={wa} target="_blank" rel="noopener">{id ? 'Konsultasi gratis' : 'Free consultation'}</a>
  <details class="mnu" bind:open bind:this={menu}>
    <summary>Menu</summary>
    <div>
      {#each links as l (l.to)}
        <a href={l.href} aria-current={path === l.to ? 'page' : undefined}>{l.label}</a>
      {/each}
      <a class="btn lt" href={wa} target="_blank" rel="noopener">{id ? 'Konsultasi awal gratis' : 'Free first consultation'}</a>
    </div>
  </details>
</header>
