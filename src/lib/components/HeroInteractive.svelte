<script>
  import HeroCanvas from '#lib/components/HeroCanvas.svelte';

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
      img: '/img/erwin.jpg',
      wa: '6287885261625'
    },
    {
      id: 'pramudya',
      name: 'Pramudya Jati Tama, S.H.',
      role: ['Partner · Licensed Advocate', 'Partner · Advokat berizin'],
      exp: ['10+ years experience', 'Lebih dari 10 tahun pengalaman'],
      img: '/img/pramudya.jpg',
      wa: '6282188551192'
    }
  ];

  const pillars = [
    {
      num: '01',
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
      num: '02',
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
      num: '03',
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
      num: '04',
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
  const base = $derived(id ? '/id' : '');
  const waHref = $derived(
    `https://wa.me/${lead.wa}?text=` +
      encodeURIComponent(
        id
          ? `Halo Atmavara Law Firm, saya ingin menjadwalkan konsultasi awal gratis terkait ${current.waTopic[1]}.`
          : `Hello Atmavara Law Firm, I would like to book a free first consultation regarding ${current.waTopic[0]}.`
      )
  );

  const onTabKey = (e, i) => {
    let next = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % pillars.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + pillars.length) % pillars.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = pillars.length - 1;
    else return;
    e.preventDefault();
    active = next;
    heroEl?.querySelector(`#hero-tab-${next}`)?.focus();
  };
</script>

<section class="hero" bind:this={heroEl}>
  <HeroCanvas {active} />

  <div class="say">
    <h1>{t('Decide with the law and the facts on the same side.', 'Ambil keputusan saat hukum dan fakta sudah sejalan.')}</h1>
    <p class="lead">{t(
      'Atmavara Law Firm advises companies and individuals in Indonesia on energy, mining, construction, civil, criminal and administrative law.',
      'Atmavara Law Firm mendampingi perusahaan dan perorangan di Indonesia di bidang energi, pertambangan, konstruksi, perdata, pidana, dan tata usaha negara.'
    )}</p>

    <div class="acts">
      <a class="btn lt" href={waHref} target="_blank" rel="noopener">{t('Free consultation on WhatsApp', 'Konsultasi gratis lewat WhatsApp')}</a>
      <a class="b2" href={base + current.href}>{current.cta[l]}</a>
    </div>

    <div class="pedigree">
      <span>{t("Partners' prior in-house & firm experience", 'Pengalaman in-house & kantor hukum para partner')}</span>
      <p>Star Energy Geothermal · JOB Pertamina–Talisman · PT Waskita Karya (Persero) Tbk · PT 28 Resources</p>
      <small>{t(
        'Experience gained before Atmavara Law Firm. The organisations named are not firm clients and do not endorse the firm.',
        'Pengalaman diperoleh sebelum Atmavara Law Firm. Organisasi yang disebut bukan klien kantor dan tidak memberikan dukungan kepada kantor.'
      )}</small>
    </div>
  </div>

  <div class="stage">
    <div class="hero-tabs" role="tablist" aria-label={t('Select a legal focus', 'Pilih fokus hukum')}>
      {#each pillars as p, i}
        <button
          id="hero-tab-{i}"
          type="button"
          role="tab"
          aria-selected={active === i}
          aria-controls="hero-panel"
          tabindex={active === i ? 0 : -1}
          onclick={() => (active = i)}
          onkeydown={(e) => onTabKey(e, i)}
        >
          <span class="num">{p.num}</span>
          <span>{p.tab[l]}</span>
        </button>
      {/each}
    </div>

    <div class="stage-panel" id="hero-panel" role="tabpanel" aria-labelledby="hero-tab-{active}">
      {#key active}
        <div class="fresh">
          <small class="stage-kicker">{t('The question we test first', 'Pertanyaan pertama yang kami uji')}</small>
          <p class="stage-q">{current.question[l]}</p>
          <ul class="stage-list">
            {#each current.items as item}
              <li>{item[l]}</li>
            {/each}
          </ul>
        </div>
      {/key}

      <div class="stage-lead">
        <a class="lead-card" href="{base}/team#{lead.id}">
          <span class="frame">
            <img src={lead.img} alt="" width="900" height="1125" fetchpriority="high">
          </span>
          <div>
            <small>{t('Partner to contact', 'Partner yang bisa dihubungi')}</small>
            <b>{lead.name}</b>
            <span>{lead.role[l]} · {lead.exp[l]}</span>
          </div>
        </a>
      </div>
    </div>
  </div>
</section>
