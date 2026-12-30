<script>
  import { afterNavigate, onNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { reveal } from '#lib/reveal.js';
  import '#lib/styles/style.css';
  import '#lib/styles/motion.css';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children } = $props();
  let main;
  let release = () => {};

  afterNavigate(() => {
    release();
    release = reveal(main);
  });

  onNavigate((navigation) => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
  const lang = $derived(/^\/id(\/|$)/.test(page.url.pathname) ? 'id' : 'en');
  const path = $derived(page.url.pathname.replace(/^\/id(?=\/|$)/, '') || '/');

  // hooks.server.js only covers the prerendered HTML, not client navigation.
  $effect(() => {
    document.documentElement.lang = lang;
  });
</script>

<svelte:head>
  <link rel="alternate" hreflang={lang === 'id' ? 'en' : 'id'} href={lang === 'id' ? path : path === '/' ? '/id' : `/id${path}`}>
</svelte:head>

<a class="skip" href="#isi">{lang === 'id' ? 'Langsung ke isi' : 'Skip to content'}</a>
<Header {lang} {path} />
<main id="isi" bind:this={main}>
  {@render children()}
</main>
<Footer {lang} />
