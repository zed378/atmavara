<script>
  import Consultation from '#lib/components/Consultation.svelte';
  import ArticleHeader from '#lib/components/ArticleHeader.svelte';
  import { i18n } from '#lib/i18n.svelte.js';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Izinnya ada. Kenapa bukaan lahannya tetap bermasalah?' : 'The permit exists. Why is the clearing still a problem?'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Izin tambang menjawab satu pertanyaan. Kawasan hutan dan waktu memunculkan dua pertanyaan lagi.' : 'A mining licence answers one question. Forest land and time raise two more.'}>
  <meta property="og:title" content="{i18n.isId ? 'Izinnya ada. Kenapa bukaan lahannya tetap bermasalah?' : 'The permit exists. Why is the clearing still a problem?'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Izin tambang menjawab satu pertanyaan. Kawasan hutan dan waktu memunculkan dua pertanyaan lagi.' : 'A mining licence answers one question. Forest land and time raise two more.'}>
</svelte:head>

<article>
  <ArticleHeader index={1} />
  {#if i18n.isId}
<div class="prose"><p>Perusahaan bisa punya izin tambang yang sah, tetapi tetap memiliki bukaan lahan yang sulit dipertanggungjawabkan. Penyebabnya sering sederhana: tiga lapisan data tidak pernah ditumpuk di satu peta.</p><h2>Lapisan pertama: izin tambang</h2><p>Izin ini menunjukkan di mana hak menambang berada. Izin ini tidak dengan sendirinya berarti semua bagian area boleh dibuka.</p><h2>Lapisan kedua: persetujuan kawasan hutan</h2><p>Kalau lokasinya berada di kawasan hutan, diperlukan persetujuan tersendiri. Batasnya sering lebih kecil daripada batas izin tambang.</p><h2>Lapisan ketiga: waktu</h2><p>Bukaan yang dilakukan sebelum persetujuan terbit menimbulkan pertanyaan yang berbeda dari bukaan sesudahnya. Simpan citra bertanggal untuk setiap bukaan, dan catat siapa yang mengelola lokasi saat itu.</p><h2>Apa yang disiapkan</h2><p>Satu set koordinat, satu tabel tanggal dan luas, dan satu berkas berisi dasar setiap bukaan. Kalau lapisannya tidak cocok, lebih baik Anda yang mengetahuinya lebih dulu.</p><p class="fine">Informasi umum, bukan nasihat hukum. Aturan bisa berubah dan setiap kasus berbeda, jadi periksa ketentuan yang berlaku sebelum bertindak.</p><a class="more" href="/id/insights">Semua wawasan</a></div>
  {:else}
<div class="prose"><p>A company can hold a valid mining licence and still have cleared land that is hard to defend. The reason is usually that three layers were never placed on one map.</p><h2>The first layer is the licence</h2><p>It shows where mining rights exist. It does not by itself show that every part of that area may be cleared.</p><h2>The second is the forest approval</h2><p>Where the site lies in a forest area, a separate approval is needed. Its boundary is often smaller than the licence boundary.</p><h2>The third is time</h2><p>Clearing done before an approval was issued raises a different question from clearing done after it. Keep dated images for each opening, and note who operated the site at that time.</p><h2>What to prepare</h2><p>One set of coordinates, one table of dates and areas, and one file with the basis for each opening. If the layers do not match, it is better that you find out first.</p><p class="fine">General information, not legal advice. Rules change and each case is different, so check the current regulation before you act.</p><a class="more" href="/insights">All insights</a></div>
  {/if}
</article>

<Consultation />
