<script>
  import Consultation from '#lib/components/Consultation.svelte';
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

<section class="ph tools-head">
  <h1>{i18n.isId ? 'Alat bantu hukum' : 'Legal tools'}</h1>
  <p class="lead">{i18n.isId ? 'Periksa kesiapan dan risiko sebelum rapat. Jawaban tetap di perangkat Anda sampai Anda memilih untuk membagikannya.' : 'Check your readiness and risks before a meeting. Answers stay on your device until you choose to share them.'}</p>
  <nav class="jump" aria-label={i18n.isId ? 'Bagian halaman' : 'On this page'}>
    <a href="#situations">{i18n.isId ? 'Uji kesiapan' : 'Readiness test'}</a>
    <a href="#chain">{i18n.isId ? 'Rantai risiko' : 'Risk chain'}</a>
    <a href="#lists">{i18n.isId ? 'Daftar periksa' : 'Checklists'}</a>
  </nav>
</section>

{#if i18n.isId}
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
{:else}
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
{/if}

<Consultation />
