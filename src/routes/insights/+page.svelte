<script>
  import Consultation from '#lib/components/Consultation.svelte';
  import Insights from '#lib/components/Insights.svelte';
  import { i18n } from '#lib/i18n.svelte.js';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Wawasan' : 'Insights'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Catatan hukum singkat tentang tambang, perusahaan, dan kontrak.' : 'Short legal notes on mining, companies and contracts.'}>
  <meta property="og:title" content="{i18n.isId ? 'Wawasan' : 'Insights'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Catatan hukum singkat tentang tambang, perusahaan, dan kontrak.' : 'Short legal notes on mining, companies and contracts.'}>
</svelte:head>

<section class="ph journal-head">
  <h1>{i18n.isId ? 'Wawasan hukum' : 'Legal insights'}</h1>
  <p class="lead">{i18n.isId ? 'Catatan praktis untuk direksi, tim proyek, dan penasihat hukum perusahaan.' : 'Practical notes for directors, project teams and in-house counsel.'}</p>
</section>
<Insights />

<Consultation />
