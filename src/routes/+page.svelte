<script>
  import { i18n } from '#lib/i18n.svelte.js';
  import HeroInteractive from '#lib/components/HeroInteractive.svelte';
  import SiteMap from '#lib/components/SiteMap.svelte';
  import { SITE } from '#lib/paths.js';

  const firm = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Atmavara Law Firm',
    url: SITE,
    logo: `${SITE}/img/mark.png`,
    image: `${SITE}/img/og.png`,
    email: 'atmavaralawfirm@gmail.com',
    telephone: ['+6287885261625', '+6282188551192'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Puri Ariesta No. C3, Jalan Koja II, RT 003/RW 012, Jatiasih',
      addressLocality: 'Kota Bekasi',
      postalCode: '17423',
      addressCountry: 'ID'
    },
    areaServed: 'ID'
  });
</script>

<svelte:head>
  <title>Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId
    ? 'Kantor hukum untuk energi, pertambangan, konstruksi, perdata, pidana, dan tata usaha negara di Indonesia.'
    : 'Law firm for energy, mining, construction, civil, criminal and administrative law in Indonesia.'}>
  <meta property="og:title" content="Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId
    ? 'Kantor hukum untuk energi, pertambangan, konstruksi, perdata, pidana, dan tata usaha negara di Indonesia.'
    : 'Law firm for energy, mining, construction, civil, criminal and administrative law in Indonesia.'}>
  {@html `<script type="application/ld+json">${firm}<\/script>`}
</svelte:head>

<HeroInteractive lang={i18n.lang} />

{#if i18n.isId}
<section class="band"><h2>Dari mana klien biasanya mulai</h2><div class="rows"><a href="/id/services#mining"><h3>Kesiapan verifikasi lapangan</h3><p>Izin, persetujuan kawasan hutan, dan bukaan lahan, dicocokkan di satu peta sebelum tim pemeriksa datang.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><a href="/id/services#ma"><h3>Uji tuntas sebelum membeli</h3><p>Apa yang ikut terbawa bersama saham atau lahannya: izin, utang, klaim, dan kewajiban yang belum dibayar.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><a href="/id/services#construction"><h3>Kontrak energi dan konstruksi</h3><p>Kontrak PPA, jual beli gas, pengeboran, dan EPC yang tidak saling bertentangan.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><a href="/id/services#criminal"><h3>Sengketa dan perkara pidana</h3><p>Perkara perdata, pidana, pencucian uang, tipikor, dan tata usaha negara.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a></div><a class="more" href="/id/services">Semua sepuluh bidang layanan</a></section>

<section class="band" style="background:#F1EDE3"><h2>Bagaimana kami bekerja</h2><ol class="steps"><li><h3>Konsultasi awal gratis</h3><p>Ceritakan masalahnya secara singkat, tanpa biaya. Kami memeriksa benturan kepentingan sebelum menerima dokumen rahasia.</p></li><li><h3>Ruang lingkup dan biaya</h3><p>Pekerjaan, jadwal, partner penanggung jawab, dan biaya disepakati tertulis sebelum dimulai.</p></li><li><h3>Pengerjaan</h3><p>Kami menguji dokumen dengan aturan dan fakta, dan memberi tahu lebih awal kalau ada yang berubah.</p></li><li><h3>Langkah berikutnya</h3><p>Anda menerima pilihan beserta risiko dan dasar hukumnya, lalu didampingi menjalankan yang dipilih.</p></li></ol></section>

<section class="band"><h2>Wawasan</h2><div class="arts"><a href="/id/article-inspection-minutes"><small>Pertambangan</small><h3>Enam hal yang dicek sebelum tanda tangan berita acara</h3><p>Berita acara bisa dibaca lagi lama setelah tim pemeriksa pulang. Bacalah sebagai bukti, bukan formalitas.</p></a><a href="/id/article-permit-and-clearing"><small>Pertambangan</small><h3>Izinnya ada. Kenapa bukaan lahannya tetap bermasalah?</h3><p>Izin tambang menjawab satu pertanyaan. Kawasan hutan dan waktu memunculkan dua pertanyaan lagi.</p></a><a href="/id/article-before-you-buy"><small>Korporasi</small><h3>Sebelum membeli perusahaan, baca apa yang ikut terbawa</h3><p>Dalam jual beli saham, perusahaannya tetap sama. Begitu juga utang, izin, dan sengketanya.</p></a></div></section>

<section class="mapb"><div class="say"><h2>Izin, kontrak, dan kondisi lapangan harus sejalan.</h2><p class="lead">Geser tahunnya dan lihat kapan bukaan keluar dari area yang disetujui. Celah seperti inilah yang kami cari sebelum pihak lain menemukannya.</p></div><SiteMap lang="id" /></section>

<section class="band sand faq"><h2>Sebelum menghubungi kami</h2><div><details name="f" open><summary>Apa yang perlu dikirim lebih dulu?<i></i></summary><p>Uraian singkat masalahnya, posisi Anda, nama para pihak, dan tenggatnya. Simpan dulu dokumen rahasia sampai kami selesai memeriksa benturan kepentingan.</p></details><details name="f"><summary>Apakah konsultasi awalnya benar-benar gratis?<i></i></summary><p>Ya. Kami mendengarkan masalahnya, menjelaskan persoalan hukum yang muncul, dan menyarankan langkah berikutnya. Penelaahan dokumen dan pendapat hukum tertulis adalah pekerjaan terpisah, dan biayanya kami sepakati lebih dulu dengan Anda.</p></details><details name="f"><summary>Bagaimana biaya selanjutnya ditentukan?<i></i></summary><p>Ruang lingkup dan biaya disepakati tertulis dalam perjanjian jasa hukum sebelum pekerjaan dimulai.</p></details><details name="f"><summary>Apakah hanya melayani perusahaan?<i></i></summary><p>Tidak. Pekerjaan proyek dan korporasi umumnya untuk perusahaan, dan kami juga mendampingi perorangan dalam perkara perdata, pidana, dan tata usaha negara.</p></details><details name="f"><summary>Saya dipanggil untuk diperiksa. Apa yang harus dilakukan?<i></i></summary><p>Simpan surat panggilannya, catat tanggal, instansi, dan status Anda di surat itu, lalu bicarakan dengan advokat sebelum hadir. Jangan mengubah atau menghilangkan dokumen apa pun.</p></details><details name="f"><summary>Bisakah menilai peluang menang?<i></i></summary><p>Kami menjelaskan risiko, dasar hukum, dan hal yang belum pasti. Kami tidak pernah menjanjikan hasil.</p></details><details name="f"><summary>Bahasa apa yang digunakan?<i></i></summary><p>Bahasa Indonesia dan Inggris, untuk nasihat maupun kontrak.</p></details></div></section>

<section class="band dark end"><h2>Ceritakan bagian yang terasa janggal.</h2><p class="lead">Konsultasi awal gratis. Beberapa kalimat sudah cukup untuk memulai. Simpan dulu dokumen rahasia sampai kami memeriksa benturan kepentingan.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Halo%20Atmavara%20Law%20Firm%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20awal%20gratis." target="_blank" rel="noopener">Konsultasi awal gratis</a><a class="b2" href="/id/contact">Semua kontak</a></div></section>
{:else}
<section class="band"><h2>Where clients usually start</h2><div class="rows"><a href="/services#mining"><h3>Field verification readiness</h3><p>Licence, forest approval and clearing, compared on one map before the inspection team arrives.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><a href="/services#ma"><h3>Due diligence before you buy</h3><p>What comes with the shares or the land: permits, debts, claims and unpaid obligations.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><a href="/services#construction"><h3>Energy and construction contracts</h3><p>PPA, gas sales, drilling and EPC contracts that do not contradict one another.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a><a href="/services#criminal"><h3>Disputes and criminal cases</h3><p>Civil, criminal, money laundering, corruption and administrative court matters.</p><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M0 10H29M20 1L29 10L20 19" fill="none" stroke="currentColor" stroke-width="2"/></svg></a></div><a class="more" href="/services">All ten practice areas</a></section>

<section class="band" style="background:#F1EDE3"><h2>How we work</h2><ol class="steps"><li><h3>Free first consultation</h3><p>Tell us the matter in brief, at no charge. We check for conflicts of interest before receiving confidential documents.</p></li><li><h3>Scope and fee</h3><p>Work, schedule, responsible partner and fee are agreed in writing before we start.</p></li><li><h3>The work</h3><p>We test the documents against the rules and the facts, and tell you early when something changes.</p></li><li><h3>A clear next step</h3><p>You receive options with their risks and legal basis, and support in carrying out the one you choose.</p></li></ol></section>

<section class="band"><h2>Insights</h2><div class="arts"><a href="/article-inspection-minutes"><small>Mining</small><h3>Six checks before you sign inspection minutes</h3><p>The minutes may be read again long after the inspection team has left. Read them as evidence, not as a formality.</p></a><a href="/article-permit-and-clearing"><small>Mining</small><h3>The permit exists. Why is the clearing still a problem?</h3><p>A mining licence answers one question. Forest land and time raise two more.</p></a><a href="/article-before-you-buy"><small>Corporate</small><h3>Before you buy a company, read what comes with it</h3><p>In a share deal the company stays the same. So do its debts, permits and disputes.</p></a></div></section>

<section class="mapb"><div class="say"><h2>The permit, the contract and the ground must agree.</h2><p class="lead">Move the year and watch when the clearing leaves the approved area. This is the kind of gap we look for, before someone else finds it.</p></div><SiteMap lang="en" /></section>

<section class="band sand faq"><h2>Before you contact us</h2><div><details name="f" open><summary>What should I send first?<i></i></summary><p>A brief outline of the matter, your role, the names of the parties and the deadline. Please hold confidential documents until we have checked for conflicts of interest.</p></details><details name="f"><summary>Is the first consultation really free?<i></i></summary><p>Yes. We listen to the matter, outline the legal issues and suggest a next step. Reviewing documents and writing a legal opinion are separate work, with the fee agreed first.</p></details><details name="f"><summary>How are further fees set?<i></i></summary><p>Scope and fee are agreed in writing in an engagement letter before work begins.</p></details><details name="f"><summary>Do you only advise companies?<i></i></summary><p>No. Project and corporate work is mainly for companies, and we also represent individuals in civil, criminal and administrative matters.</p></details><details name="f"><summary>I have been called in for questioning. What should I do?<i></i></summary><p>Keep the summons, note the date, agency and your stated status, and speak to a lawyer before attending. Do not alter or remove any document.</p></details><details name="f"><summary>Can you tell us our chances of winning?<i></i></summary><p>We explain the risks, legal basis and what remains uncertain. We never promise an outcome.</p></details><details name="f"><summary>Which languages do you work in?<i></i></summary><p>Indonesian and English, for both advice and contracts.</p></details></div></section>

<section class="band dark end"><h2>Tell us what does not add up.</h2><p class="lead">The first consultation is free. A few lines are enough to start. Please hold confidential documents until we have checked for conflicts of interest.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Hello%20Atmavara%20Law%20Firm%2C%20I%20would%20like%20to%20book%20a%20free%20first%20consultation." target="_blank" rel="noopener">Free first consultation</a><a class="b2" href="/contact">All contact details</a></div></section>
{/if}
