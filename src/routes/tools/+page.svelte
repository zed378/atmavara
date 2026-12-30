<script>
  import { i18n } from '#lib/i18n.svelte.js';
  import ReadinessTest from '#lib/components/ReadinessTest.svelte';
  import RiskChain from '#lib/components/RiskChain.svelte';
  import Checklists from '#lib/components/Checklists.svelte';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Alat bantu' : 'Tools'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Uji kesiapan, rantai risiko, dan daftar periksa.' : 'Readiness test, risk chain and checklists.'}>
  <meta property="og:title" content="{i18n.isId ? 'Alat bantu' : 'Tools'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Uji kesiapan, rantai risiko, dan daftar periksa.' : 'Readiness test, risk chain and checklists.'}>
</svelte:head>

{#if i18n.isId}
<section class="ph"><h1>Periksa dulu posisi Anda sendiri</h1><p class="lead">Tiga alat yang bisa dipakai tanpa menghubungi kami. Jawaban Anda tidak dikirim ke mana pun.</p></section>
<section class="band sit" id="situations">
<h2>Apa yang sedang Anda hadapi?</h2>
<p>Pilih situasinya, lalu jawab tiga pertanyaan. Anda akan melihat bagian mana yang perlu dibereskan lebih dulu.</p>
<ReadinessTest lang="id" />
</section>
<section class="band chain" id="chain">
<h2>Ikuti satu masalah menembus semua kontrak</h2>
<p>Pilih masalahnya, lalu bandingkan kalau ditangani lebih awal dan kalau terlambat.</p>
<RiskChain lang="id" />
</section>
<section class="band lists" id="lists"><h2>Daftar periksa untuk dibawa ke rapat</h2><p>Centang yang sudah selesai, lalu salin daftarnya untuk tim. Centangnya hanya tersimpan di browser ini.</p><Checklists lang="id" /></section>
<section class="band dark end"><h2>Ceritakan bagian yang terasa janggal.</h2><p class="lead">Konsultasi awal gratis. Beberapa kalimat sudah cukup untuk memulai. Simpan dulu dokumen rahasia sampai kami memeriksa benturan kepentingan.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Halo%20Atmavara%20Law%20Firm%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20awal%20gratis." target="_blank" rel="noopener">Konsultasi awal gratis</a><a class="b2" href="/id/contact">Semua kontak</a></div></section>
{:else}
<section class="ph"><h1>Check your own position first</h1><p class="lead">Three tools you can use without contacting us. Your answers are not sent anywhere.</p></section>
<section class="band sit" id="situations">
<h2>What is on your desk today?</h2>
<p>Pick a situation and answer three questions. You will see which points to settle first.</p>
<ReadinessTest lang="en" />
</section>
<section class="band chain" id="chain">
<h2>Follow one problem through the contracts</h2>
<p>Choose what goes wrong, then compare handling it early with handling it late.</p>
<RiskChain lang="en" />
</section>
<section class="band lists" id="lists"><h2>Checklists to take into the meeting</h2><p>Tick what is done, then copy the list to your team. Ticks are kept only in this browser.</p><Checklists lang="en" /></section>
<section class="band dark end"><h2>Tell us what does not add up.</h2><p class="lead">The first consultation is free. A few lines are enough to start. Please hold confidential documents until we have checked for conflicts of interest.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Hello%20Atmavara%20Law%20Firm%2C%20I%20would%20like%20to%20book%20a%20free%20first%20consultation." target="_blank" rel="noopener">Free first consultation</a><a class="b2" href="/contact">All contact details</a></div></section>
{/if}
