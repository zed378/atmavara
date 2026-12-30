<script>
  import { i18n } from '#lib/i18n.svelte.js';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Wawasan' : 'Insights'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Catatan hukum singkat tentang tambang, perusahaan, dan kontrak.' : 'Short legal notes on mining, companies and contracts.'}>
  <meta property="og:title" content="{i18n.isId ? 'Wawasan' : 'Insights'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Catatan hukum singkat tentang tambang, perusahaan, dan kontrak.' : 'Short legal notes on mining, companies and contracts.'}>
</svelte:head>

{#if i18n.isId}
<section class="ph"><h1>Catatan untuk orang yang harus menandatangani</h1><p class="lead">Bacaan singkat dan praktis untuk Direksi, tim proyek, dan legal internal.</p></section>
<section class="band"><div class="arts" style="margin-top:0"><a href="/id/article-inspection-minutes"><small>Pertambangan</small><h2>Enam hal yang dicek sebelum tanda tangan berita acara</h2><p>Berita acara bisa dibaca lagi lama setelah tim pemeriksa pulang. Bacalah sebagai bukti, bukan formalitas.</p></a><a href="/id/article-permit-and-clearing"><small>Pertambangan</small><h2>Izinnya ada. Kenapa bukaan lahannya tetap bermasalah?</h2><p>Izin tambang menjawab satu pertanyaan. Kawasan hutan dan waktu memunculkan dua pertanyaan lagi.</p></a><a href="/id/article-before-you-buy"><small>Korporasi</small><h2>Sebelum membeli perusahaan, baca apa yang ikut terbawa</h2><p>Dalam jual beli saham, perusahaannya tetap sama. Begitu juga utang, izin, dan sengketanya.</p></a></div></section>
<section class="band dark end"><h2>Ceritakan bagian yang terasa janggal.</h2><p class="lead">Konsultasi awal gratis. Beberapa kalimat sudah cukup untuk memulai. Simpan dulu dokumen rahasia sampai kami memeriksa benturan kepentingan.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Halo%20Atmavara%20Law%20Firm%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20awal%20gratis." target="_blank" rel="noopener">Konsultasi awal gratis</a><a class="b2" href="/id/contact">Semua kontak</a></div></section>
{:else}
<section class="ph"><h1>Notes for people who have to sign</h1><p class="lead">Short, practical reading for directors, project teams and in-house counsel.</p></section>
<section class="band"><div class="arts" style="margin-top:0"><a href="/article-inspection-minutes"><small>Mining</small><h2>Six checks before you sign inspection minutes</h2><p>The minutes may be read again long after the inspection team has left. Read them as evidence, not as a formality.</p></a><a href="/article-permit-and-clearing"><small>Mining</small><h2>The permit exists. Why is the clearing still a problem?</h2><p>A mining licence answers one question. Forest land and time raise two more.</p></a><a href="/article-before-you-buy"><small>Corporate</small><h2>Before you buy a company, read what comes with it</h2><p>In a share deal the company stays the same. So do its debts, permits and disputes.</p></a></div></section>
<section class="band dark end"><h2>Tell us what does not add up.</h2><p class="lead">The first consultation is free. A few lines are enough to start. Please hold confidential documents until we have checked for conflicts of interest.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Hello%20Atmavara%20Law%20Firm%2C%20I%20would%20like%20to%20book%20a%20free%20first%20consultation." target="_blank" rel="noopener">Free first consultation</a><a class="b2" href="/contact">All contact details</a></div></section>
{/if}
