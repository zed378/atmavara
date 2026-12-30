<script>
  import { onMount } from 'svelte';
  import { checklists } from '#lib/data.js';

  let { lang } = $props();
  const l = $derived(lang === 'id' ? 1 : 0);

  let ticks = $state({});
  let notice = $state({});
  let storageBlocked = $state(false);
  const timers = new Map();

  onMount(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('atmavara-ticks'));
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) ticks = saved;
    } catch {
      ticks = {};
      storageBlocked = true;
    }
    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };
  });

  const save = () => {
    try {
      localStorage.setItem('atmavara-ticks', JSON.stringify(ticks));
    } catch {
      storageBlocked = true;
    }
  };

  const tick = (key, value) => {
    ticks[key] = value;
    save();
  };

  const reset = (i) => {
    checklists[i].p.forEach((_, j) => {
      ticks[`c${i}-${j}`] = false;
    });
    save();
    setNotice(i, l ? 'Daftar direset' : 'Checklist reset');
  };

  const doneCounts = $derived(checklists.map((c, i) => c.p.filter((_, j) => ticks[`c${i}-${j}`]).length));

  const setNotice = (i, msg) => {
    notice[i] = msg;
    clearTimeout(timers.get(i));
    timers.set(
      i,
      setTimeout(() => {
        notice[i] = '';
        timers.delete(i);
      }, 2200)
    );
  };

  const copy = async (i) => {
    const list = checklists[i];
    const text = list.t[l] + '\n' + list.p.map((p, j) => (ticks[`c${i}-${j}`] ? '[x] ' : '[ ] ') + p[l]).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setNotice(i, l ? 'Tersalin' : 'Copied');
    } catch {
      setNotice(i, l ? 'Penyalinan diblokir' : 'Copy was blocked');
    }
  };
</script>

{#if storageBlocked}
  <p class="cl-warn" role="status">
    {l
      ? 'Penyimpanan browser tidak tersedia. Centang hanya bertahan selama kunjungan ini.'
      : 'Browser storage is unavailable. Ticks will last for this visit only.'}
  </p>
{/if}

<div class="cols" id="cl">
  {#each checklists as c, i}
    <article>
      <p class="cl-meta">{doneCounts[i]} / {c.p.length} {l ? 'selesai' : 'done'}</p>
      <progress value={doneCounts[i]} max={c.p.length} aria-label={c.t[l]}></progress>
      <h3>{c.t[l]}</h3>
      {#each c.p as p, j}
        <label><input type="checkbox" checked={!!ticks[`c${i}-${j}`]} onchange={(e) => tick(`c${i}-${j}`, e.currentTarget.checked)}><span>{p[l]}</span></label>
      {/each}
      <div class="gap"></div>
      <div class="cl-acts">
        <button class="cp" type="button" onclick={() => copy(i)}>{notice[i] || (l ? 'Salin daftar' : 'Copy checklist')}</button>
        <button class="cp-reset" type="button" disabled={doneCounts[i] === 0} onclick={() => reset(i)}>{l ? 'Atur ulang' : 'Reset'}</button>
      </div>
      <span class="sr-only" aria-live="polite">{notice[i] || ''}</span>
    </article>
  {/each}
</div>
