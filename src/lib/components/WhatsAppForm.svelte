<script>
  import { topics, deadlines } from '#lib/data.js';

  let { lang } = $props();
  const id = $derived(lang === 'id');
  const l = $derived(id ? 1 : 0);
  const partners = [
    { name: 'Erwin Erlangga Atmaja', short: 'Erwin', number: '6287885261625' },
    { name: 'Pramudya Jati Tama', short: 'Pramudya', number: '6282188551192' }
  ];

  let topic = $state(0);
  let deadline = $state(0);
  let to = $state(0);

  const message = $derived(
    id
      ? `Halo Pak ${partners[to].short}, saya ingin berdiskusi dengan Atmavara Law Firm. Topik: ${topics[topic][1]}. Tenggat: ${deadlines[deadline][1]}.`
      : `Hello ${partners[to].short}, I would like to speak with Atmavara Law Firm. Topic: ${topics[topic][0]}. Deadline: ${deadlines[deadline][0]}.`
  );
</script>

<form class="wf" id="wf" onsubmit={(e) => e.preventDefault()}>
  <h2>{id ? 'Susun pesan WhatsApp' : 'Prepare a WhatsApp message'}</h2>
  <label for="w1"><b>{id ? 'Topik' : 'Topic'}</b><select id="w1" bind:value={topic}>{#each topics as o, i}<option value={i}>{o[l]}</option>{/each}</select></label>
  <label for="w2"><b>{id ? 'Tenggat' : 'Deadline'}</b><select id="w2" bind:value={deadline}>{#each deadlines as o, i}<option value={i}>{o[l]}</option>{/each}</select></label>
  <label for="w3"><b>{id ? 'Kirim ke' : 'Send to'}</b><select id="w3" bind:value={to}>{#each partners as p, i}<option value={i}>{p.name}</option>{/each}</select></label>
  <div>
    <b>{id ? 'Pratinjau pesan' : 'Message preview'}</b>
    <output id="wm" for="w1 w2 w3" aria-live="polite">{message}</output>
  </div>
  <p>{id ? 'Anda dapat menyunting pesan di WhatsApp sebelum mengirimnya.' : 'You can edit the message in WhatsApp before sending it.'}</p>
  <div><a class="btn lt" id="wg" href="https://wa.me/{partners[to].number}?text={encodeURIComponent(message)}" target="_blank" rel="noopener">{id ? 'Buka WhatsApp' : 'Open WhatsApp'}</a></div>
</form>
