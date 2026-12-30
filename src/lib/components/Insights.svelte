<script>
  import { i18n } from '#lib/i18n.svelte.js';
  import { localize } from '#lib/paths.js';
  import { articles } from '#lib/articles.js';

  let { home = false } = $props();
  const l = $derived(i18n.isId ? 1 : 0);
</script>

<section class="band journal" aria-label={l ? 'Wawasan' : 'Insights'}>
  {#if home}
    <div class="journal-title">
      <h2>{l ? 'Wawasan hukum' : 'Legal insights'}</h2>
      <a class="more" href={localize(i18n.lang, '/insights')}>{l ? 'Semua wawasan' : 'All insights'}</a>
    </div>
  {/if}
  <div class="arts">
    {#each articles as article, i}
      <a href={localize(i18n.lang, article.href)}>
        <picture>
          <source media="(max-width:760px)" srcset="/img/{article.image}-sm.webp">
          <img src="/img/{article.image}.webp" alt="" width="960" height="600" loading={home || i ? 'lazy' : 'eager'} fetchpriority={!home && i === 0 ? 'high' : 'auto'}>
        </picture>
        <div>
          <small>{article.category[l]}</small>
          <svelte:element this={home ? 'h3' : 'h2'}>{article.title[l]}</svelte:element>
          <p>{article.summary[l]}</p>
        </div>
      </a>
    {/each}
  </div>
</section>
