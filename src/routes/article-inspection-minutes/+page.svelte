<script>
  import Consultation from '#lib/components/Consultation.svelte';
  import ArticleHeader from '#lib/components/ArticleHeader.svelte';
  import { i18n } from '#lib/i18n.svelte.js';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Enam hal yang dicek sebelum tanda tangan berita acara' : 'Six checks before you sign inspection minutes'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Berita acara bisa dibaca lagi lama setelah tim pemeriksa pulang. Bacalah sebagai bukti, bukan formalitas.' : 'The minutes may be read again long after the inspection team has left. Read them as evidence, not as a formality.'}>
  <meta property="og:title" content="{i18n.isId ? 'Enam hal yang dicek sebelum tanda tangan berita acara' : 'Six checks before you sign inspection minutes'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Berita acara bisa dibaca lagi lama setelah tim pemeriksa pulang. Bacalah sebagai bukti, bukan formalitas.' : 'The minutes may be read again long after the inspection team has left. Read them as evidence, not as a formality.'}>
</svelte:head>

<article>
  <ArticleHeader index={0} />
  {#if i18n.isId}
<div class="prose"><p>Berita acara mencatat siapa yang datang, apa yang dilihat, dan apa yang diserahkan. Tanda tangan di akhir hari yang panjang bisa memastikan hal yang sebenarnya belum pasti. Luangkan waktu untuk memeriksa enam hal.</p><h2>Siapa, kapan, dan di mana</h2><p>Cocokkan nama petugas dengan surat tugasnya. Periksa tanggal, lokasi, dan titik koordinat dengan catatan kunjungan Anda sendiri.</p><h2>Seberapa luas, dan sejak kapan</h2><p>Angka luas tidak banyak artinya tanpa cara pengukurannya. Tanyakan bagaimana diukur, citra mana yang dipakai, dan tahun bukaan yang diasumsikan. Kalau data Anda berbeda, sampaikan selagi tim masih di tempat.</p><h2>Apa yang diminta dan apa yang diserahkan</h2><p>Tuliskan semua dokumen yang diminta, yang diserahkan, dan yang masih kurang. Simpan salinan daftar yang sama.</p><h2>Tuliskan keberatan</h2><p>Minta keberatan Anda ditulis di dokumen yang sama. Kalau ditolak, catat penolakannya dan segera kirim klarifikasi tertulis. Jangan pernah mengubah data, dan jangan menandatangani bagian yang masih kosong.</p><p class="fine">Informasi umum, bukan nasihat hukum. Aturan bisa berubah dan setiap kasus berbeda, jadi periksa ketentuan yang berlaku sebelum bertindak.</p><a class="more" href="/id/insights">Semua wawasan</a></div>
  {:else}
<div class="prose"><p>Inspection minutes record who came, what was seen and what was handed over. A signature at the end of a long day can settle points nobody meant to settle. Take the time to check six things.</p><h2>Who, when and where</h2><p>Match the officials’ names with the assignment letter. Check the date, the location and the coordinates against your own record of the visit.</p><h2>How large, and since when</h2><p>An area figure means little without the method behind it. Ask how it was measured, which image was used and which year of clearing it assumes. If your data differs, say so while the team is still present.</p><h2>What was asked and what was given</h2><p>List every document requested, handed over and still outstanding. Keep a copy of the same list.</p><h2>Put disagreement in writing</h2><p>Ask for your objection to be written on the same document. If that is refused, record the refusal and send a written clarification promptly. Never alter data, and never sign a blank space.</p><p class="fine">General information, not legal advice. Rules change and each case is different, so check the current regulation before you act.</p><a class="more" href="/insights">All insights</a></div>
  {/if}
</article>

<Consultation />
