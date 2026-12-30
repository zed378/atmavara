<script>
  import { i18n } from '#lib/i18n.svelte.js';
</script>

<svelte:head>
  <title>{i18n.isId ? 'Privasi, ketentuan, dan sangkalan' : 'Privacy, terms and disclaimer'} | Atmavara Law Firm</title>
  <meta name="description" content={i18n.isId ? 'Bagaimana situs ini menangani informasi.' : 'How this website handles information.'}>
  <meta property="og:title" content="{i18n.isId ? 'Privasi, ketentuan, dan sangkalan' : 'Privacy, terms and disclaimer'} | Atmavara Law Firm">
  <meta property="og:description" content={i18n.isId ? 'Bagaimana situs ini menangani informasi.' : 'How this website handles information.'}>
</svelte:head>

{#if i18n.isId}
<section class="ph"><h1>Privasi, ketentuan, dan sangkalan</h1><p class="lead">Dalam bahasa sederhana, supaya Anda tahu apa yang terjadi sebelum menghubungi kami.</p></section>
<div class="prose"><h2 id="privacy">Privasi</h2><p>Situs ini tidak memiliki formulir yang mengirim data kepada kami, tidak memakai pelacak iklan, dan tidak memakai analitik. Centang pada daftar periksa hanya tersimpan di browser Anda. Penyedia hosting kami dapat menyimpan catatan akses teknis.</p><p>Kalau Anda menghubungi kami lewat WhatsApp atau email, kami menerima isi pesan Anda dan memakainya untuk membalas, memeriksa benturan kepentingan, dan mengerjakan jasa hukum kalau Anda menunjuk kami. WhatsApp dan penyedia email memproses pesan sesuai kebijakan mereka sendiri. Anda dapat meminta untuk melihat, memperbaiki, atau menghapus data pribadi Anda lewat atmavaralawfirm@gmail.com. Sebagian catatan mungkin wajib disimpan menurut hukum atau kewajiban profesi.</p><h2 id="terms">Ketentuan penggunaan</h2><p>Anda boleh membaca, mencetak, dan membagikan halaman ini dengan menyebut sumbernya. Mohon tidak menerbitkannya sebagai karya sendiri atau mengubah maknanya. Isi situs dapat kami perbarui atau hapus sewaktu-waktu.</p><h2 id="disclaimer">Sangkalan</h2><p>Situs ini memuat informasi umum dan bukan nasihat hukum. Menghubungi kami tidak dengan sendirinya menimbulkan hubungan advokat dan klien. Hubungan itu dimulai saat kedua pihak menyepakati penunjukan secara tertulis. Peta di situs ini adalah ilustrasi, bukan lokasi nyata.</p></div>
{:else}
<section class="ph"><h1>Privacy, terms and disclaimer</h1><p class="lead">In plain language, so you know what happens before you write to us.</p></section>
<div class="prose"><h2 id="privacy">Privacy</h2><p>This website has no enquiry form that sends data to us, no advertising trackers and no analytics. Your ticked checklist items are kept only in your own browser. Our hosting provider may keep technical access logs.</p><p>If you contact us by WhatsApp or email, we receive what you send and use it to reply, check for conflicts of interest and, if you engage us, carry out the work. WhatsApp and the email provider process messages under their own policies. You may ask to see, correct or delete your personal data by writing to atmavaralawfirm@gmail.com. Some records may have to be kept by law or professional duty.</p><h2 id="terms">Terms of use</h2><p>You may read, print and share these pages with their source. Please do not republish them as your own or change their meaning. We may update or remove content without notice.</p><h2 id="disclaimer">Disclaimer</h2><p>This website provides general information and is not legal advice. Contacting us does not by itself create an advocate–client relationship; that begins when both sides agree on the engagement in writing. The site map is an illustration, not a real location.</p></div>
{/if}
