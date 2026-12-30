<script>
  import Consultation from '#lib/components/Consultation.svelte';
  import ArticleHeader from '#lib/components/ArticleHeader.svelte';
  import { i18n } from '#lib/i18n.svelte.js';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Sebelum membeli perusahaan, baca apa yang ikut terbawa' : 'Before you buy a company, read what comes with it'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Dalam jual beli saham, perusahaannya tetap sama. Begitu juga utang, izin, dan sengketanya.' : 'In a share deal the company stays the same. So do its debts, permits and disputes.'}>
  <meta property="og:title" content="{i18n.isId ? 'Sebelum membeli perusahaan, baca apa yang ikut terbawa' : 'Before you buy a company, read what comes with it'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Dalam jual beli saham, perusahaannya tetap sama. Begitu juga utang, izin, dan sengketanya.' : 'In a share deal the company stays the same. So do its debts, permits and disputes.'}>
</svelte:head>

<article>
  <ArticleHeader index={2} />
  {#if i18n.isId}
<div class="prose"><p>Pembeli sering mulai dari harga. Pertanyaan yang lebih berguna adalah kewajiban apa yang masih ditanggung perusahaan sehari setelah sahamnya berpindah.</p><h2>Siapa yang berhak menjual</h2><p>Bandingkan akta, daftar pemegang saham, dan data resmi perusahaan. Periksa apakah pasangan, pemegang saham lain, atau pemberi pinjaman juga harus setuju.</p><h2>Apa yang tetap melekat pada perusahaan</h2><p>Cari PNBP dan pajak yang belum dibayar, jaminan atas aset, sengketa yang berjalan, tuntutan karyawan, dan kewajiban izin yang belum selesai.</p><h2>Bagaimana kontrak menjawabnya</h2><p>Temuan harus mengubah isi perjanjian: syarat sebelum penutupan, pernyataan khusus dari penjual, hak atas ganti rugi, dan pembayaran bertahap.</p><h2>Kapan harus berhenti</h2><p>Ada masalah yang bisa dihitung dalam harga, ada yang tidak. Sebelum berunding, tentukan temuan apa yang membuat transaksi dibatalkan, lalu tuliskan.</p><p class="fine">Informasi umum, bukan nasihat hukum. Aturan bisa berubah dan setiap kasus berbeda, jadi periksa ketentuan yang berlaku sebelum bertindak.</p><a class="more" href="/id/insights">Semua wawasan</a></div>
  {:else}
<div class="prose"><p>Buyers often start with the price. The more useful question is what the company will still owe the day after the shares change hands.</p><h2>Who may sell</h2><p>Compare the deeds, the shareholder register and the official company record. Check whether a spouse, co-shareholder or lender must also agree.</p><h2>What stays with the company</h2><p>Look for unpaid state charges and taxes, security over assets, open disputes, employee claims and unfinished permit obligations.</p><h2>How the contract responds</h2><p>Findings should change the agreement: conditions before closing, specific promises by the seller, a right to compensation and money released in stages.</p><h2>When to stop</h2><p>Some problems can be priced and some cannot. Decide before negotiations which findings would end the deal, and write them down.</p><p class="fine">General information, not legal advice. Rules change and each case is different, so check the current regulation before you act.</p><a class="more" href="/insights">All insights</a></div>
  {/if}
</article>

<Consultation />
