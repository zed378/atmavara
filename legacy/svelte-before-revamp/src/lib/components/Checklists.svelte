<script>
  import { onMount } from 'svelte';
  import { checklists } from '#lib/data.js';

  let { lang } = $props();
  const l = $derived(lang === 'id' ? 1 : 0);

  let ticks = $state({});
  let notice = $state({});

  onMount(() => {
    try {
      ticks = JSON.parse(localStorage.getItem('atmavara-ticks')) || {};
    } catch {
      ticks = {};
    }
  });

  const tick = (key, value) => {
    ticks[key] = value;
    try {
      localStorage.setItem('atmavara-ticks', JSON.stringify(ticks));
    } catch {
      // Storage can be unavailable in private mode; ticks then last for this visit only.
    }
  };

  const copy = async (i) => {
    const list = checklists[i];
    const text = list.t[l] + '\n' + list.p.map((p, j) => (ticks[`c${i}-${j}`] ? '[x] ' : '[ ] ') + p[l]).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      notice[i] = l ? 'Tersalin' : 'Copied';
    } catch {
      notice[i] = l ? 'Penyalinan diblokir' : 'Copy was blocked';
    }
    setTimeout(() => (notice[i] = ''), 2200);
  };
</script>

<div class="cols" id="cl">
  {#each checklists as c, i}
    <article>
      <h3>{c.t[l]}</h3>
      {#each c.p as p, j}
        <label><input type="checkbox" checked={!!ticks[`c${i}-${j}`]} onchange={(e) => tick(`c${i}-${j}`, e.currentTarget.checked)}><span>{p[l]}</span></label>
      {/each}
      <div class="gap"></div>
      <button class="cp" type="button" onclick={() => copy(i)}>{notice[i] || (l ? 'Salin daftar' : 'Copy checklist')}</button>
    </article>
  {/each}
</div>
