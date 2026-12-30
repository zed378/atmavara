<script>
  import { tick } from 'svelte';
  import { localize } from '#lib/paths.js';

  let { lang = 'en' } = $props();
  const id = $derived(lang === 'id');
  const l = $derived(id ? 1 : 0);
  const t = (en, local) => (id ? local : en);

  const partners = [
    {
      id: 'erwin',
      name: 'Erwin Erlangga Atmaja, S.H., M.H.',
      role: ['Managing Partner · PERADI member', 'Managing Partner · anggota PERADI'],
      exp: ['15+ years experience', 'Lebih dari 15 tahun pengalaman'],
      wa: '6287885261625'
    },
    {
      id: 'pramudya',
      name: 'Pramudya Jati Tama, S.H.',
      role: ['Partner · Licensed Advocate', 'Partner · Advokat berizin'],
      exp: ['10+ years experience', 'Lebih dari 10 tahun pengalaman'],
      wa: '6282188551192'
    }
  ];

  const pillars = [
    { tab: ['The firm', 'Firma kami'], photo: 'balance', lead: 0 },
    {
      photo: 'ridge',
      tab: ['Mining & forestry', 'Tambang & kehutanan'],
      cta: ['See mining services', 'Lihat layanan tambang'],
      href: '/services#mining',
      question: [
        'Do the licence boundary, forest approval and actual clearing tell the same story?',
        'Apakah batas izin, persetujuan kawasan hutan, dan bukaan lahan menunjukkan hal yang sama?'
      ],
      items: [
        ['IUP, RKAB & PPKH review', 'Penelaahan IUP, RKAB & PPKH'],
        ['Field inspection readiness', 'Kesiapan verifikasi lapangan'],
        ['Land acquisition & jetty permits', 'Pembebasan lahan & izin jetty']
      ],
      lead: 1,
      waTopic: ['Mining and forestry', 'Pertambangan dan kehutanan']
    },
    {
      photo: 'power',
      tab: ['Energy & EPC', 'Energi & EPC'],
      cta: ['See energy & EPC services', 'Lihat layanan energi & EPC'],
      href: '/services#energy',
      question: [
        'If one contract slips by a month, which other agreement triggers a claim?',
        'Jika satu kontrak mundur sebulan, perjanjian mana lagi yang ikut memicu klaim?'
      ],
      items: [
        ['PPA, GEECA & gas sales', 'PPA, GEECA & jual beli gas'],
        ['Drilling & FIDIC-based EPC', 'Kontrak pengeboran & EPC berbasis FIDIC'],
        ['Variations, EOT & project finance', 'Variasi, perpanjangan waktu & pendanaan proyek']
      ],
      lead: 0,
      waTopic: ['Energy, oil, gas and EPC contracts', 'Kontrak energi, migas, dan EPC']
    },
    {
      photo: 'city',
      tab: ['Corporate & M&A', 'Korporasi & M&A'],
      cta: ['See corporate & M&A services', 'Lihat layanan korporasi & M&A'],
      href: '/services#ma',
      question: [
        'What unpaid obligations, claims and disputes stay inside the company after closing?',
        'Kewajiban, klaim, dan sengketa apa yang tetap melekat pada perusahaan setelah transaksi?'
      ],
      items: [
        ['Legal due diligence before signing', 'Uji tuntas hukum sebelum tanda tangan'],
        ['Share purchase & governance', 'Perjanjian jual beli saham & tata kelola'],
        ['Commercial supply & JOA review', 'Review kontrak pasokan & kerja sama operasi']
      ],
      lead: 0,
      waTopic: ['Corporate and M&A', 'Korporasi dan M&A']
    },
    {
      photo: 'chambers',
      tab: ['Disputes & criminal', 'Sengketa & pidana'],
      cta: ['See dispute services', 'Lihat layanan sengketa'],
      href: '/services#criminal',
      question: [
        'What is your exact legal status, what is being asked, and which deadline applies?',
        'Apa status hukum Anda, apa yang sedang diminta, dan tenggat mana yang berlaku?'
      ],
      items: [
        ['Civil claims, notices & mediation', 'Somasi, gugatan perdata & mediasi'],
        ['Criminal, AML & corruption defence', 'Pidana, TPPU & perkara tipikor'],
        ['Administrative objections & court', 'Keberatan & sengketa tata usaha negara']
      ],
      lead: 1,
      waTopic: ['Disputes and criminal cases', 'Sengketa dan perkara pidana']
    }
  ];

  let active = $state(0);
  let heroEl;

  const current = $derived(pillars[active]);
  const lead = $derived(partners[current.lead]);
  const waHref = $derived(
    `https://wa.me/${lead.wa}?text=` +
      encodeURIComponent(
        !active ? t('Hello Atmavara Law Firm, I would like to book a free first consultation.', 'Halo Atmavara Law Firm, saya ingin menjadwalkan konsultasi awal gratis.') : id
          ? `Halo Atmavara Law Firm, saya ingin menjadwalkan konsultasi awal gratis terkait ${current.waTopic[1]}.`
          : `Hello Atmavara Law Firm, I would like to book a free first consultation regarding ${current.waTopic[0]}.`
      )
  );

  const onTabKey = async (e, i) => {
    let next = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % pillars.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + pillars.length) % pillars.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = pillars.length - 1;
    else return;
    e.preventDefault();
    active = next;
    await tick();
    heroEl?.querySelector(`#hero-tab-${next}`)?.focus();
  };
</script>

<section class="hero" bind:this={heroEl} aria-label={t('Firm and practice areas', 'Firma dan bidang praktik')}>
  {#key active}
    <picture class={['scene', { intro: !active }]}>
      <source media="(max-width: 760px)" srcset="/img/{current.photo}-sm.webp">
      <img src="/img/{current.photo}.webp" width="1800" height="1200" fetchpriority="high" alt="">
    </picture>
  {/key}

  <div class="hero-nav">
    <div class="hero-tabs" role="tablist" aria-label={t('Practice areas', 'Bidang praktik')}>
      {#each pillars as p, i}
        <button id="hero-tab-{i}" type="button" role="tab" aria-selected={active === i}
          aria-controls="hero-panel" tabindex={active === i ? 0 : -1}
          onclick={() => active = i} onkeydown={(e) => onTabKey(e, i)}>
          <span class="num">0{i + 1}</span><span>{p.tab[l]}</span>
        </button>
      {/each}
    </div>
    <div class="turn">
      {#each [-1, 1] as dir}
        <button type="button" aria-label={dir < 0 ? t('Previous slide', 'Slide sebelumnya') : t('Next slide', 'Slide berikutnya')}
          onclick={() => active = (active + dir + pillars.length) % pillars.length}>
          <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
            <path d={dir < 0 ? 'M23 10H2M10 2L2 10L10 18' : 'M1 10H22M14 2L22 10L14 18'} stroke="currentColor" stroke-width="1.4"/>
          </svg>
        </button>
      {/each}
    </div>
  </div>

  <div class="hero-copy" id="hero-panel" role="tabpanel" aria-labelledby="hero-tab-{active}" aria-live="polite">
    {#key active}
      <div class="fresh">
        <h1 class={{ 'sr-only': active !== 0 }}>{t('Legal counsel for', 'Nasihat hukum untuk')} <span>{t('projects and disputes', 'proyek dan sengketa')}</span></h1>
        {#if active === 0}
          <p class="lead">{t(
            'Atmavara Law Firm advises businesses and individuals in Indonesia, from mining permits and energy contracts to civil and criminal cases.',
            'Atmavara Law Firm mendampingi perusahaan dan perorangan di Indonesia, dari perizinan tambang dan kontrak energi hingga perkara perdata dan pidana.'
          )}</p>
        {:else}
          <h2>{current.question[l]}</h2>
          <ul class="stage-list">
            {#each current.items as item}<li>{item[l]}</li>{/each}
          </ul>
          <a class="lead-card" href={localize(lang, '/team') + '#' + lead.id}>
            <img src="/img/{lead.id}-sm.webp" alt="" width="48" height="60">
            <span><b>{lead.name}</b>{lead.role[l]} · {lead.exp[l]}</span>
          </a>
        {/if}
        <div class="acts">
          <a class="btn lt" href={waHref} target="_blank" rel="noopener">{t('Talk to a partner', 'Hubungi partner')}
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.4"/></svg>
          </a>
          <a class="b2" href={localize(lang, active ? current.href : '/services')}>{active ? current.cta[l] : t('Our practice areas', 'Bidang layanan')}</a>
        </div>
      </div>
    {/key}
  </div>
</section>

<aside class="pedigree">
  <a href={localize(lang, '/team')}>
    <span class="pair">{#each partners as partner}<img src="/img/{partner.id}-sm.webp" alt="" width="48" height="60">{/each}</span>
    {t('Our partners’ experience', 'Pengalaman para partner')}
  </a>
  <div>
    <p>Star Energy Geothermal · JOB Pertamina–Talisman · PT Waskita Karya (Persero) Tbk · PT 28 Resources</p>
    <small>{t(
      'Prior roles held by our partners. These organisations are not clients of Atmavara Law Firm and do not endorse the firm.',
      'Pengalaman sebelum bergabung dengan Atmavara Law Firm. Organisasi tersebut bukan klien kami dan tidak memberikan dukungan kepada firma.'
    )}</small>
  </div>
</aside>
