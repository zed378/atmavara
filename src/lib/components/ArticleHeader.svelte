<script>
  import { i18n } from '#lib/i18n.svelte.js';
  import { localize } from '#lib/paths.js';
  import { articles } from '#lib/articles.js';
  let { index } = $props();
  const article = $derived(articles[index]);
  const l = $derived(i18n.isId ? 1 : 0);
</script>

<header class="article-head">
  <div>
    <nav aria-label={l ? 'Lokasi halaman' : 'Breadcrumb'}>
      <a href={localize(i18n.lang, '/insights')}>{l ? 'Wawasan' : 'Insights'}</a>
      <span aria-hidden="true">/</span>{article.category[l]}
    </nav>
    <h1>{article.title[l]}</h1>
    <p class="lead">{article.summary[l]}</p>
  </div>
  <picture>
    <source media="(max-width:760px)" srcset="/img/{article.image}-sm.webp">
    <img src="/img/{article.image}.webp" width="960" height="600" alt="" fetchpriority="high">
  </picture>
</header>
