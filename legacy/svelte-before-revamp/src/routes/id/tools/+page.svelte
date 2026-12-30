<script>
  import ReadinessTest from '#lib/components/ReadinessTest.svelte';
  import RiskChain from '#lib/components/RiskChain.svelte';
  import Checklists from '#lib/components/Checklists.svelte';
</script>

<svelte:head>
  <title>Alat bantu | Atmavara Law Firm</title>
  <meta name="description" content="Uji kesiapan, rantai risiko, dan daftar periksa.">
  <meta property="og:title" content="Alat bantu | Atmavara Law Firm">
  <meta property="og:description" content="Uji kesiapan, rantai risiko, dan daftar periksa.">
</svelte:head>

<section class="ph"><h1>Periksa dulu posisi Anda sendiri</h1><p class="lead">Tiga alat yang bisa dipakai tanpa menghubungi kami. Jawaban Anda tidak dikirim ke mana pun.</p></section>
<section class="band sit" id="situations">
<h2>Apa yang sedang Anda hadapi?</h2>
<p>Pilih situasinya, lalu jawab tiga pertanyaan. Anda akan melihat bagian mana yang perlu dibereskan lebih dulu. Jawaban Anda tidak dikirim ke mana pun.</p>
<ReadinessTest lang="id" />
</section>
<section class="band chain" id="chain">
<h2>Ikuti satu masalah menembus semua kontrak</h2>
<p>Pilih masalahnya, lalu bandingkan kalau ditangani lebih awal dan kalau terlambat.</p>
<RiskChain lang="id" />
</section>
<section class="band lists" id="lists"><h2>Daftar periksa untuk dibawa ke rapat</h2><p>Centang yang sudah selesai, lalu salin daftarnya untuk tim. Centangnya hanya tersimpan di browser ini.</p><Checklists lang="id" /></section>
<section class="band dark end"><h2>Ceritakan bagian yang terasa janggal.</h2><p class="lead">Konsultasi awal gratis. Beberapa kalimat sudah cukup untuk memulai. Simpan dulu dokumen rahasia sampai kami memeriksa benturan kepentingan.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Halo%20Atmavara%20Law%20Firm%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20awal%20gratis." target="_blank" rel="noopener">Konsultasi awal gratis</a><a class="b2" href="/id/contact">Semua kontak</a></div></section>
