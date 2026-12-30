<script>
  import { i18n } from '#lib/i18n.svelte.js';
  import ErrorView from '#lib/components/ErrorView.svelte';

  const t = (en, id) => (i18n.isId ? id : en);
</script>

<svelte:head>
  <title>404 | {t('Page not found', 'Halaman tidak ditemukan')} | Atmavara Law Firm</title>
  <meta name="robots" content="noindex">
</svelte:head>

<ErrorView status={404} />
