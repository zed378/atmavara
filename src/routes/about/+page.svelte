<script>
  import Consultation from '#lib/components/Consultation.svelte';
  import { i18n } from '#lib/i18n.svelte.js';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Tentang kami' : 'About'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Prinsip kerja Atmavara Law Firm.' : 'What Atmavara Law Firm stands for.'}>
  <meta property="og:title" content="{i18n.isId ? 'Tentang kami' : 'About'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Prinsip kerja Atmavara Law Firm.' : 'What Atmavara Law Firm stands for.'}>
</svelte:head>

{#if i18n.isId}
<section class="ph firm-head">
  <div><h1>Penilaian independen, nasihat berprinsip</h1><p class="lead">Kami memeriksa dasar hukum dan mengujinya dengan fakta agar keputusan hari ini tetap melindungi kepentingan Anda di kemudian hari.</p></div>
  <img src="/img/mark.png" width="536" height="364" alt="">
</section>
<section class="band sand name"><h2>Arti nama kami</h2><dl><div><dt>Atma</dt><dd><b>Jiwa: integritas dan keadilan</b>Hukum yang dijalankan dengan nurani. Bukan sekadar prosedur atau transaksi, melainkan berpijak pada keadilan substantif dan integritas moral.</dd></div><div><dt>Vara</dt><dd><b>Terpilih: keunggulan dan kepercayaan</b>Komitmen pada standar layanan yang tinggi, ketelitian analisis, dan kepercayaan yang diberikan klien kepada kami.</dd></div></dl></section>
<section class="band"><h2>Yang menjadi pegangan kami</h2><div class="three"><div><h3>Hukum lebih dulu</h3><p>Setiap rekomendasi menyebut dasar hukumnya dan bagian yang masih bisa ditafsirkan.</p></div><div><h3>Fakta selalu diperiksa</h3><p>Kami meminta tanggal, peta, bukti bayar, dan tanda tangan, karena perkara ditentukan oleh hal yang bisa dibuktikan.</p></div><div><h3>Jangka panjang</h3><p>Kami memilih penyelesaian yang tetap kuat meskipun manajemen, pemilik, atau pejabatnya berganti.</p></div></div></section>
<section class="band two" style="background:#ECE6D9"><h2>Yang tidak akan kami lakukan</h2><ul class="no"><li>Menjanjikan hasil perkara</li><li>Menerima pekerjaan yang berbenturan dengan kewajiban kepada klien lain</li><li>Membantu mengubah, menyembunyikan, atau memundurkan tanggal dokumen</li><li>Menawarkan atau mengatur pembayaran yang tidak sah</li></ul></section>
{:else}
<section class="ph firm-head">
  <div><h1>Independent judgment, principled counsel</h1><p class="lead">We test legal advice against the facts so that today’s decisions protect your interests over the long term.</p></div>
  <img src="/img/mark.png" width="536" height="364" alt="">
</section>
<section class="band sand name"><h2>What our name means</h2><dl><div><dt>Atma</dt><dd><b>Soul: integrity and justice</b>Law practised with conscience. We look past procedure and the transaction itself, towards substantive justice and moral integrity.</dd></div><div><dt>Vara</dt><dd><b>Chosen: excellence and trust</b>A commitment to high standards of service, careful analysis and the trust our clients place in us.</dd></div></dl></section>
<section class="band"><h2>What guides our work</h2><div class="three"><div><h3>Law first</h3><p>Every recommendation names its legal basis and what remains open to interpretation.</p></div><div><h3>Facts always</h3><p>We ask for dates, maps, payments and signatures, because a case is decided on what can be shown.</p></div><div><h3>The long term</h3><p>We prefer a solution that still stands after a change of management, owner or official.</p></div></div></section>
<section class="band two" style="background:#ECE6D9"><h2>What we will not do</h2><ul class="no"><li>Promise the outcome of a case</li><li>Accept work that conflicts with our duty to another client</li><li>Help alter, hide or backdate documents</li><li>Offer or arrange improper payments</li></ul></section>
{/if}

<Consultation />
