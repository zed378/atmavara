<script>
  import { page } from '$app/state';
  import { i18n } from '#lib/i18n.svelte.js';
  import ErrorView from '#lib/components/ErrorView.svelte';

  const status = $derived(page.status || 404);
  const t = (en, local) => (i18n.isId ? local : en);
</script>

<svelte:head>
  <title>{status} — {status === 404 ? t('Page not found', 'Halaman tidak ditemukan') : t('Error', 'Terjadi kesalahan')} | Atmavara Law Firm</title>
  <meta name="robots" content="noindex">
</svelte:head>

<ErrorView {status} message={page.error?.message || ''} />
