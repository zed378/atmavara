<script>
  import { onMount } from 'svelte';
  import { afterNavigate, onNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { i18n } from '#lib/i18n.svelte.js';
  import { reveal } from '#lib/reveal.js';
  import '#lib/styles/style.css';
  import '#lib/styles/motion.css';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children } = $props();
  let main;
  let release = () => {};

  onMount(() => {
    i18n.init();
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

  const path = $derived(page.url.pathname || '/');
</script>

<a class="skip" href="#isi">{i18n.isId ? 'Langsung ke isi' : 'Skip to content'}</a>
<Header lang={i18n.lang} {path} />
<main id="isi" bind:this={main}>
  {@render children()}
</main>
<Footer lang={i18n.lang} />
