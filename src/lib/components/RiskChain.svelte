<script>
  import { events } from "#lib/data.js";

  let { lang } = $props();
  const l = $derived(lang === "id" ? 1 : 0);

  let ev = $state(0);
  let late = $state(true);
  let runs = $state(0);

  const choose = (nextEvent, nextLate) => {
    ev = nextEvent;
    late = nextLate;
    runs++;
  };
</script>

<div class="pick">
  <div
    id="ev"
    role="group"
    aria-label={l ? "Pilih masalah" : "Choose an issue"}
  >
    {#each events as e, i}
      <button
        type="button"
        aria-pressed={i === ev}
        onclick={() => choose(i, late)}
      >
        {e.t[l]}
      </button>
    {/each}
  </div>
  <div
    id="when"
    role="group"
    aria-label={l ? "Pilih waktu penanganan" : "Choose response timing"}
  >
    <button
      type="button"
      aria-pressed={!late}
      onclick={() => choose(ev, false)}
    >
      {l ? "Ditangani awal" : "Handled early"}
    </button>
    <button type="button" aria-pressed={late} onclick={() => choose(ev, true)}>
      {l ? "Terlambat ditangani" : "Handled late"}
    </button>
  </div>
</div>
<!-- The key recreates the list so the CSS animation restarts on each choice. -->
{#key runs}
  <ol class={["fall", { late, go: runs > 0 }]} id="fall" aria-live="polite">
    {#each events[ev].s as s, i}
      <li style="--i:{i}">
        <h3>{s[l]}</h3>
        <p>{late && s[4] ? s[4 + l] : s[2 + l]}</p>
      </li>
    {/each}
  </ol>
{/key}
