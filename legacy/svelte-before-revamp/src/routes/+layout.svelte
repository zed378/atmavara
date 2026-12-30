<script>
  import { page } from '$app/state';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children } = $props();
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
<main id="isi">
  {@render children()}
</main>
<Footer {lang} />
