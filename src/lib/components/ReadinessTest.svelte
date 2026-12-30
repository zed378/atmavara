<script>
  import { situations } from '#lib/data.js';

  let { lang } = $props();
  const l = $derived(lang === 'id' ? 1 : 0);
  const t = (en, id) => (lang === 'id' ? id : en);
  const answers = [['In order', 'Sudah beres'], ['Not sure', 'Belum yakin'], ['Not yet', 'Belum']];

  let sit = $state(0);
  let given = $state({});

  const current = $derived(situations[sit]);
  const picked = $derived(given[sit] ?? []);
  const done = $derived([0, 1, 2].filter((i) => picked[i] != null).length);
  const open = $derived([0, 1, 2].filter((i) => picked[i] > 0).map((i) => current.q[i][l]));

  const result = $derived.by(() => {
    if (!done) return t('Answer what you know. “Not sure” is a useful answer.', 'Jawab yang Anda tahu. “Belum yakin” juga jawaban yang berguna.');
    if (done < 3) return t(`${3 - done} more to answer.`, `Tinggal ${3 - done} pertanyaan lagi.`);
    if (!open.length) return t('All three are in order. Keep the evidence in one file.', 'Ketiganya sudah beres. Simpan buktinya di satu berkas.');
    const list = new Intl.ListFormat(lang).format(open.map((x) => x.toLowerCase()));
    return t(`Check ${list} first.`, `Periksa dulu ${list}.`);
  });

  const wa = $derived.by(() => {
    const extra = open.length ? t(' Open points: ', ' Yang belum beres: ') + open.join('; ') + '.' : '';
    const hello = t('Hello Atmavara Law Firm, I would like to discuss: ', 'Halo Atmavara Law Firm, saya ingin berdiskusi: ');
    return 'https://wa.me/6287885261625?text=' + encodeURIComponent(hello + current.t[l] + '.' + extra);
  });

  const answer = (q, a) => {
    const row = (given[sit] ??= []);
    row[q] = row[q] === a ? null : a;
  };
</script>

<div class="desk">
  <div class="tabs" id="tabs" role="group" aria-label={t('Choose a situation', 'Pilih situasi')}>
    {#each situations as s, i}
      <button type="button" aria-pressed={i === sit} onclick={() => (sit = i)}>{s.t[l]}</button>
    {/each}
  </div>
  <div class="test">
    <div id="qs">
      {#key sit}
      {#each current.q as q, i}
        <div class="fresh" style="animation-delay:{i * 80}ms">
        <div class="q">
          <div><h3>{q[l]}</h3><p>{q[2 + l]}</p></div>
          <div class="ans" role="group" aria-label={q[l]}>
            {#each answers as a, j}
              <button type="button" class={{ bad: j > 0 }} aria-pressed={picked[i] === j} onclick={() => answer(i, j)}>{a[l]}</button>
            {/each}
          </div>
        </div>
        </div>
      {/each}
      {/key}
    </div>
    <div class="out"><p id="res" aria-live="polite">{#key result}<span class="fresh" style="display:block">{result}</span>{/key}</p><a class="btn" id="wa" href={wa} target="_blank" rel="noopener">{t('Discuss on WhatsApp', 'Diskusikan lewat WhatsApp')}<span class="sr-only">{t(' (opens in a new tab)', ' (membuka tab baru)')}</span></a></div>
  </div>
</div>
