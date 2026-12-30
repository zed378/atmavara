<script>
  import { i18n } from '#lib/i18n.svelte.js';
  import { localize } from '#lib/paths.js';

  const t = (en, id) => i18n.isId ? id : en;
  const message = $derived(t(
    'Hello Atmavara Law Firm, I would like to book a free first consultation.',
    'Halo Atmavara Law Firm, saya ingin menjadwalkan konsultasi awal gratis.'
  ));
</script>

<section class="band dark end">
  <div>
    <h2>{t('Speak with a partner', 'Bicarakan dengan partner')}</h2>
    <p>{t(
      'The first consultation is free. A few lines about the matter and your deadline are enough. Please hold confidential documents until we have checked for conflicts of interest.',
      'Konsultasi awal gratis. Ceritakan singkat masalah dan tenggat Anda. Simpan dulu dokumen rahasia sampai kami selesai memeriksa benturan kepentingan.'
    )}</p>
  </div>
  <div class="acts">
    <a class="btn" href={'https://wa.me/6287885261625?text=' + encodeURIComponent(message)} target="_blank" rel="noopener">
      {t('Open WhatsApp', 'Buka WhatsApp')}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.4"/></svg>
    </a>
    <a class="b2" href={localize(i18n.lang, '/contact')}>{t('All contacts', 'Semua kontak')}</a>
  </div>
</section>
