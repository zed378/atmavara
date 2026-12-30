<script>
  import { onMount } from 'svelte';
  import { afterNavigate, goto, onNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { i18n, prefersId } from '#lib/i18n.svelte.js';
  import { SITE, bare, localize } from '#lib/paths.js';
  import { reveal } from '#lib/reveal.js';
  import '#lib/styles/style.css';
  import '#lib/styles/hero.css';
  import '#lib/styles/motion.css';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children } = $props();
  let main;
  let release = () => {};

  onMount(() => {
    // Only the bare home page follows the visitor's language; any other address is taken as asked.
    if (location.pathname === '/' && prefersId()) goto('/id' + location.hash, { replaceState: true });
  });

  $effect(() => {
    document.documentElement.lang = i18n.lang;
  });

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

  const path = $derived(bare(page.url.pathname));
</script>

<svelte:head>
  {#if path !== '/404' && !page.error}
    <link rel="canonical" href="{SITE}{localize(i18n.lang, path)}">
    <link rel="alternate" hreflang="en" href="{SITE}{localize('en', path)}">
    <link rel="alternate" hreflang="id" href="{SITE}{localize('id', path)}">
    <link rel="alternate" hreflang="x-default" href="{SITE}{localize('en', path)}">
    <meta property="og:url" content="{SITE}{localize(i18n.lang, path)}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content={i18n.isId ? 'id_ID' : 'en_US'}>
    <meta property="og:image" content="{SITE}/img/og.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
  {/if}
</svelte:head>

<a class="skip" href="#isi">{i18n.isId ? 'Langsung ke isi' : 'Skip to content'}</a>
<Header lang={i18n.lang} {path} />
<main id="isi" bind:this={main}>
  {@render children()}
</main>
<Footer lang={i18n.lang} />
