<script>
  let { active = 0, lang = 'en' } = $props();
  const id = $derived(lang === 'id');
  const t = (en, local) => (id ? local : en);
</script>

<div class="plate" aria-hidden="true">
  <svg viewBox="0 0 600 380" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="plate-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="10" stroke="#D0633A" stroke-width="2" opacity="0.65" />
      </pattern>
      <pattern id="plate-grid" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#E5CDA9" stroke-width="0.5" opacity="0.14" />
      </pattern>
      <radialGradient id="plate-glow" cx="50%" cy="48%" r="52%">
        <stop offset="0%" stop-color="#1E3B37" stop-opacity="0.95" />
        <stop offset="100%" stop-color="#0E1F1D" stop-opacity="1" />
      </radialGradient>
    </defs>

    <!-- Archival base -->
    <rect width="600" height="380" fill="url(#plate-glow)" />
    <rect width="600" height="380" fill="url(#plate-grid)" />

    <!-- Fine drafting crop marks -->
    <g stroke="#CAAE79" stroke-width="0.9" opacity="0.5">
      <path d="M22 36V22H36M564 22H578V36M578 344V358H564M36 358H22V344" />
      <line x1="22" y1="190" x2="36" y2="190" />
      <line x1="564" y1="190" x2="578" y2="190" />
      <line x1="300" y1="22" x2="300" y2="32" />
      <line x1="300" y1="348" x2="300" y2="358" />
    </g>

    {#if active === 0}
      <!-- 01 Mining & Forestry: layered topographic contours + IUP vs PPKH overlap -->
      <g class="plate-scene">
        <path d="M70 290C110 210 190 120 310 105C425 90 505 150 530 235C548 295 495 335 390 330C270 324 140 340 70 290Z" stroke="#E5CDA9" stroke-width="0.9" opacity="0.22" />
        <path d="M105 275C140 205 205 140 305 128C400 116 465 162 490 225C506 270 462 308 378 302C280 295 168 312 105 275Z" stroke="#E5CDA9" stroke-width="0.9" opacity="0.32" />
        <path d="M142 258C172 200 224 156 300 148C375 140 426 176 446 218C460 250 424 282 360 278C284 274 196 286 142 258Z" stroke="#CAAE79" stroke-width="1" opacity="0.45" />
        <path d="M188 238C212 195 250 170 298 166C348 162 384 186 398 214C408 236 382 258 338 256C288 254 228 262 188 238Z" stroke="#CAAE79" stroke-width="1" opacity="0.6" />

        <!-- Mining licence boundary (IUP) -->
        <polygon points="150,92 438,92 438,266 392,266 392,306 150,306" stroke="#E5CDA9" stroke-width="2" fill="#E5CDA9" fill-opacity="0.04" />
        <!-- Forest approval boundary (PPKH) -->
        <polygon points="196,132 356,132 356,228 318,228 318,278 196,278" stroke="#F6F0E4" stroke-width="1.6" stroke-dasharray="8 6" fill="#F6F0E4" fill-opacity="0.03" />

        <!-- Cleared land overlapping outside PPKH -->
        <path d="M356 172C398 166 426 196 422 232C418 256 394 268 356 262Z" fill="url(#plate-hatch)" stroke="#D0633A" stroke-width="1.5" />
        <circle cx="388" cy="216" r="5" fill="#D0633A" />
        <circle cx="388" cy="216" r="14" stroke="#D0633A" stroke-width="1" opacity="0.7" />
        <line x1="402" y1="216" x2="466" y2="216" stroke="#D0633A" stroke-width="1" stroke-dasharray="3 3" />

        <!-- Minimal plate labels -->
        <text x="158" y="82" fill="#E5CDA9" font-size="11" font-family="Inter, sans-serif" letter-spacing="0.06em">IUP</text>
        <text x="204" y="122" fill="#F6F0E4" font-size="11" font-family="Inter, sans-serif" letter-spacing="0.06em">PPKH</text>
        <text x="472" y="212" fill="#F0A27F" font-size="10.5" font-family="Inter, sans-serif">{t('GAP AREA', 'AREA CELAH')}</text>
        <text x="472" y="227" fill="#C9CFC8" font-size="10" font-family="Inter, sans-serif">{t('Verify date', 'Cek tanggal')}</text>
      </g>
    {:else if active === 1}
      <!-- 02 Energy & EPC: aligned contractual chain & drafting compass arcs -->
      <g class="plate-scene">
        <!-- Sweeping compass arcs -->
        <circle cx="300" cy="190" r="138" stroke="#CAAE79" stroke-width="0.7" stroke-dasharray="4 6" opacity="0.35" />
        <circle cx="300" cy="190" r="96" stroke="#E5CDA9" stroke-width="0.6" opacity="0.22" />
        <path d="M90 190H510" stroke="#E5CDA9" stroke-width="0.8" opacity="0.28" />

        <!-- Connection lines -->
        <path d="M180 150C230 150 230 190 250 190" stroke="#CAAE79" stroke-width="1.4" />
        <path d="M350 190C370 190 370 150 420 150" stroke="#CAAE79" stroke-width="1.4" />
        <path d="M180 232C230 232 230 190 250 190" stroke="#D0633A" stroke-width="1.4" stroke-dasharray="5 4" />
        <path d="M350 190C370 190 370 232 420 232" stroke="#D0633A" stroke-width="1.4" stroke-dasharray="5 4" />

        <!-- Architectural contract nodes -->
        <rect x="76" y="122" width="104" height="56" fill="#142A27" stroke="#E5CDA9" stroke-width="1.4" />
        <text x="128" y="147" text-anchor="middle" fill="#E5CDA9" font-size="13" font-family="EB Garamond, Georgia, serif">PPA / GEECA</text>
        <text x="128" y="164" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Offtake & COD', 'Jual beli & COD')}</text>

        <rect x="76" y="204" width="104" height="56" fill="#142A27" stroke="#CAAE79" stroke-width="1.2" />
        <text x="128" y="229" text-anchor="middle" fill="#F6F0E4" font-size="13" font-family="EB Garamond, Georgia, serif">FIDIC / EPC</text>
        <text x="128" y="246" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Scope & EOT', 'Ruang lingkup')}</text>

        <rect x="246" y="156" width="108" height="68" fill="#1E3B37" stroke="#E5CDA9" stroke-width="2" />
        <text x="300" y="186" text-anchor="middle" fill="#F6F0E4" font-size="14" font-family="EB Garamond, Georgia, serif">{t('CRITICAL', 'TENGGAT')}</text>
        <text x="300" y="204" text-anchor="middle" fill="#CAAE79" font-size="11" font-family="Inter, sans-serif">{t('MILESTONE', 'KRITIS')}</text>

        <rect x="420" y="122" width="104" height="56" fill="#142A27" stroke="#E5CDA9" stroke-width="1.4" />
        <text x="472" y="147" text-anchor="middle" fill="#E5CDA9" font-size="13" font-family="EB Garamond, Georgia, serif">{t('FINANCING', 'PENDANAAN')}</text>
        <text x="472" y="164" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Covenants', 'Persyaratan')}</text>

        <rect x="420" y="204" width="104" height="56" fill="#142A27" stroke="#D0633A" stroke-width="1.4" />
        <text x="472" y="229" text-anchor="middle" fill="#F0A27F" font-size="13" font-family="EB Garamond, Georgia, serif">{t('CLAIM RISK', 'RISIKO KLAIM')}</text>
        <text x="472" y="246" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('LD & notices', 'Denda & surat')}</text>
      </g>
    {:else if active === 2}
      <!-- 03 Corporate & M&A: Venn verification of Deed, Share Register & Ministry Record -->
      <g class="plate-scene">
        <circle cx="242" cy="176" r="96" stroke="#E5CDA9" stroke-width="1.6" fill="#E5CDA9" fill-opacity="0.04" />
        <circle cx="358" cy="176" r="96" stroke="#CAAE79" stroke-width="1.6" fill="#CAAE79" fill-opacity="0.04" />
        <circle cx="300" cy="242" r="88" stroke="#D0633A" stroke-width="1.4" stroke-dasharray="6 5" fill="#D0633A" fill-opacity="0.05" />

        <!-- Center alignment crosshair -->
        <circle cx="300" cy="196" r="18" fill="#142A27" stroke="#E5CDA9" stroke-width="1.8" />
        <line x1="292" y1="196" x2="308" y2="196" stroke="#E5CDA9" stroke-width="1.2" />
        <line x1="300" y1="188" x2="300" y2="204" stroke="#E5CDA9" stroke-width="1.2" />

        <text x="196" y="138" text-anchor="middle" fill="#E5CDA9" font-size="12.5" font-family="EB Garamond, Georgia, serif">{t('Deed', 'Akta')}</text>
        <text x="196" y="153" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Articles', 'Anggaran dasar')}</text>

        <text x="404" y="138" text-anchor="middle" fill="#CAAE79" font-size="12.5" font-family="EB Garamond, Georgia, serif">{t('Shareholders', 'Pemegang saham')}</text>
        <text x="404" y="153" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Register', 'Daftar saham')}</text>

        <text x="300" y="294" text-anchor="middle" fill="#F0A27F" font-size="12.5" font-family="EB Garamond, Georgia, serif">{t('Ministry record', 'Data Kemenkum')}</text>
        <text x="300" y="309" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Must match', 'Harus selaras')}</text>

        <text x="300" y="54" text-anchor="middle" fill="#E5CDA9" font-size="10.5" font-family="Inter, sans-serif" letter-spacing="0.08em">{t('PRE-CLOSING VERIFICATION', 'VERIFIKASI PRA-TRANSAKSI')}</text>
      </g>
    {:else}
      <!-- 04 Disputes & Criminal: evidentiary chronology & status ledger -->
      <g class="plate-scene">
        <!-- Main horizontal axis -->
        <line x1="76" y1="196" x2="524" y2="196" stroke="#E5CDA9" stroke-width="1.6" />
        <line x1="76" y1="202" x2="524" y2="202" stroke="#CAAE79" stroke-width="0.6" opacity="0.45" />

        <!-- Node 1 -->
        <line x1="120" y1="196" x2="120" y2="126" stroke="#E5CDA9" stroke-width="1" />
        <circle cx="120" cy="196" r="6" fill="#E5CDA9" />
        <text x="120" y="108" text-anchor="middle" fill="#E5CDA9" font-size="12" font-family="EB Garamond, Georgia, serif">{t('Notice / Summons', 'Somasi / Panggilan')}</text>
        <text x="120" y="122" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Date & mandate', 'Tanggal & mandat')}</text>

        <!-- Node 2 -->
        <line x1="240" y1="196" x2="240" y2="262" stroke="#CAAE79" stroke-width="1" />
        <circle cx="240" cy="196" r="6" fill="#142A27" stroke="#CAAE79" stroke-width="2" />
        <text x="240" y="280" text-anchor="middle" fill="#F6F0E4" font-size="12" font-family="EB Garamond, Georgia, serif">{t('Status Check', 'Cek Status')}</text>
        <text x="240" y="294" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Rights & scope', 'Hak & ruang lingkup')}</text>

        <!-- Node 3 -->
        <line x1="362" y1="196" x2="362" y2="126" stroke="#D0633A" stroke-width="1.2" />
        <circle cx="362" cy="196" r="7" fill="#D0633A" />
        <circle cx="362" cy="196" r="15" stroke="#D0633A" stroke-width="0.9" opacity="0.6" />
        <text x="362" y="108" text-anchor="middle" fill="#F0A27F" font-size="12" font-family="EB Garamond, Georgia, serif">{t('Deadline', 'Tenggat Waktu')}</text>
        <text x="362" y="122" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Evidence preserved', 'Bukti dijaga utuh')}</text>

        <!-- Node 4 -->
        <line x1="480" y1="196" x2="480" y2="262" stroke="#E5CDA9" stroke-width="1" />
        <circle cx="480" cy="196" r="6" fill="#E5CDA9" />
        <text x="480" y="280" text-anchor="middle" fill="#E5CDA9" font-size="12" font-family="EB Garamond, Georgia, serif">{t('Response', 'Tanggapan')}</text>
        <text x="480" y="294" text-anchor="middle" fill="#C9CFC8" font-size="9.5" font-family="Inter, sans-serif">{t('Court / mediation', 'Sidang / mediasi')}</text>

        <text x="300" y="54" text-anchor="middle" fill="#E5CDA9" font-size="10.5" font-family="Inter, sans-serif" letter-spacing="0.08em">{t('EVIDENCE & CHRONOLOGY FIRST', 'BUKTI & KRONOLOGI LEBIH DULU')}</text>
      </g>
    {/if}
  </svg>
</div>
