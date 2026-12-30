<script>
  import { i18n } from '#lib/i18n.svelte.js';
  import WhatsAppForm from '#lib/components/WhatsAppForm.svelte';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Kontak' : 'Contact'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Bicara dengan partner Atmavara Law Firm.' : 'Speak to a partner of Atmavara Law Firm.'}>
  <meta property="og:title" content="{i18n.isId ? 'Kontak' : 'Contact'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Bicara dengan partner Atmavara Law Firm.' : 'Speak to a partner of Atmavara Law Firm.'}>
</svelte:head>

{#if i18n.isId}
<section class="ph contact-head"><h1>Mulai dengan pesan singkat</h1><p class="lead">Konsultasi awal gratis. Masalahnya, posisi Anda, dan tenggatnya sudah cukup. Mohon jangan kirim dokumen rahasia dulu.</p><a class="more" href="#wf">Susun pesan WhatsApp</a></section>
<section class="band two"><dl class="reach"><dt>Erwin Erlangga Atmaja, S.H., M.H.</dt><dd><a href="https://wa.me/6287885261625" target="_blank" rel="noopener">+62 878 8526 1625</a></dd><dt>Pramudya Jati Tama, S.H.</dt><dd><a href="https://wa.me/6282188551192" target="_blank" rel="noopener">+62 821 8855 1192</a></dd><dt>Email</dt><dd><a href="mailto:atmavaralawfirm@gmail.com">atmavaralawfirm@gmail.com</a></dd><dt>Kantor</dt><dd>Puri Ariesta No. C3, Jalan Koja II, RT 003/RW 012, Jatiasih, Kota Bekasi 17423, Indonesia</dd><dt>LinkedIn</dt><dd>atmavara lawfirm</dd></dl>
<WhatsAppForm lang="id" /></section>
{:else}
<section class="ph contact-head"><h1>Start with a short message</h1><p class="lead">The first consultation is free. The matter, your role and the deadline are enough. Please do not send confidential documents yet.</p><a class="more" href="#wf">Prepare a WhatsApp message</a></section>
<section class="band two"><dl class="reach"><dt>Erwin Erlangga Atmaja, S.H., M.H.</dt><dd><a href="https://wa.me/6287885261625" target="_blank" rel="noopener">+62 878 8526 1625</a></dd><dt>Pramudya Jati Tama, S.H.</dt><dd><a href="https://wa.me/6282188551192" target="_blank" rel="noopener">+62 821 8855 1192</a></dd><dt>Email</dt><dd><a href="mailto:atmavaralawfirm@gmail.com">atmavaralawfirm@gmail.com</a></dd><dt>Office</dt><dd>Puri Ariesta No. C3, Jalan Koja II, RT 003/RW 012, Jatiasih, Kota Bekasi 17423, Indonesia</dd><dt>LinkedIn</dt><dd>atmavara lawfirm</dd></dl>
<WhatsAppForm lang="en" /></section>
{/if}
