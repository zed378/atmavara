<script>
  import { onMount } from 'svelte';

  let { active = 0 } = $props();
  let canvas;
  let pointer = { x: 0.68, y: 0.48, tx: 0.68, ty: 0.48, active: false };
  let modeBlend = 0;
  let still;

  // Reduced motion draws one frame, so it has to be redrawn when the tab changes.
  $effect(() => {
    active;
    still?.();
  });

  onMount(() => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawMining = (t, px, py) => {
      // Sweeping organic topographic ridges + survey fault sweep
      const lines = 22;
      const baseX = w * 0.68;
      const baseY = h * 0.5;
      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const yBase = h * (0.04 + ratio * 0.96);
        const isAccent = i === 11 || i === 12;
        ctx.beginPath();
        ctx.lineWidth = isAccent ? 1.8 : 0.75 + (1 - Math.abs(ratio - 0.5) * 2) * 0.65;
        ctx.strokeStyle = isAccent
          ? `rgba(208, 99, 58, ${0.58 - Math.abs(i - 11.5) * 0.14})`
          : `rgba(229, 205, 169, ${0.07 + Math.sin(ratio * Math.PI) * 0.24})`;
        if (i % 4 === 0 && !isAccent) ctx.setLineDash([7, 9]);
        else ctx.setLineDash([]);

        const step = 18;
        for (let x = -20; x <= w + 20; x += step) {
          const nx = (x - baseX) / (w * 0.34);
          const ny = (yBase - baseY) / (h * 0.44);
          const hill = Math.exp(-(nx * nx + ny * ny) * 1.45) * 92;
          const wave =
            Math.sin(x * 0.0055 + t * 0.55 + i * 0.42) * 18 +
            Math.cos(x * 0.009 - t * 0.38 + i * 0.28) * 9;
          const dx = x - px;
          const dy = yBase - py;
          const dist = Math.hypot(dx, dy);
          const warp = Math.exp(-dist * 0.0065) * ((py - yBase) * 0.28 + Math.sin(t * 1.4 + i * 0.3) * 10);
          const y = yBase - hill + wave + warp;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Dramatic focal survey ring pulsing subtly near terrain peak
      const rx = w * 0.72 + (px - w * 0.5) * 0.05;
      const ry = h * 0.46 + (py - h * 0.5) * 0.05;
      for (let r = 0; r < 3; r++) {
        const rad = 28 + ((t * 22 + r * 38) % 114);
        const alpha = (1 - rad / 142) * 0.38;
        ctx.beginPath();
        ctx.arc(rx, ry, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(208, 99, 58, ${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#D0633A';
      ctx.fill();
    };

    const drawEnergy = (t, px, py) => {
      // Flowing harmonic power & contract streamlines converging through a focal node
      const nodeX = w * 0.74 + (px - w * 0.5) * 0.08;
      const nodeY = h * 0.48 + (py - h * 0.5) * 0.08;
      const streams = 18;
      for (let i = 0; i < streams; i++) {
        const spread = (i / (streams - 1) - 0.5) * 2;
        const isHot = Math.abs(i - 8.5) < 1.2;
        ctx.beginPath();
        ctx.lineWidth = isHot ? 1.8 : 0.85;
        ctx.strokeStyle = isHot
          ? `rgba(208, 99, 58, ${0.52})`
          : `rgba(202, 174, 121, ${0.1 + (1 - Math.abs(spread)) * 0.25})`;
        for (let x = -20; x <= w + 20; x += 16) {
          const pull = Math.exp(-Math.pow((x - nodeX) / (w * 0.2), 2));
          const flow = Math.sin(x * 0.008 - t * (1.2 + Math.abs(spread) * 0.5) + i * 0.6) * (26 * (1 - pull * 0.75));
          const y = nodeY + spread * (h * 0.52) * (1 - pull * 0.82) + flow;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // Precision meridian arcs around focal node
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        const r = 68 + k * 54;
        ctx.arc(nodeX, nodeY, r, t * (0.28 - k * 0.08) + k, t * (0.28 - k * 0.08) + k + Math.PI * 1.15);
        ctx.strokeStyle = k === 0 ? 'rgba(229, 205, 169, 0.45)' : 'rgba(202, 174, 121, 0.24)';
        ctx.lineWidth = k === 0 ? 1.4 : 0.9;
        ctx.stroke();
      }
    };

    const drawCorporate = (t, px, py) => {
      // Interlocking architectural orbital ellipses symbolizing Deed, Register & Ministry alignment
      const cx = w * 0.72 + (px - w * 0.5) * 0.07;
      const cy = h * 0.5 + (py - h * 0.5) * 0.06;
      const sets = [
        { ox: -52, oy: -28, rx: 190, ry: 112, rot: -0.26, col: 'rgba(229, 205, 169, 0.36)', dash: [] },
        { ox: 48, oy: -22, rx: 185, ry: 108, rot: 0.32, col: 'rgba(202, 174, 121, 0.34)', dash: [] },
        { ox: 0, oy: 42, rx: 175, ry: 104, rot: 0.04, col: 'rgba(208, 99, 58, 0.42)', dash: [8, 8] }
      ];
      sets.forEach((s, idx) => {
        for (let ring = 0; ring < 3; ring++) {
          const scale = 0.72 + ring * 0.22;
          ctx.save();
          ctx.translate(cx + s.ox * Math.cos(t * 0.2 + idx), cy + s.oy * Math.sin(t * 0.25 + idx));
          ctx.rotate(s.rot + Math.sin(t * 0.3 + idx) * 0.08 + ring * 0.04);
          ctx.beginPath();
          ctx.ellipse(0, 0, s.rx * scale, s.ry * scale, 0, 0, Math.PI * 2);
          ctx.strokeStyle = s.col;
          ctx.lineWidth = ring === 1 ? 1.5 : 0.7;
          ctx.setLineDash(s.dash);
          ctx.stroke();
          ctx.restore();
        }
      });
      ctx.setLineDash([]);
      // Center alignment reticle
      ctx.beginPath();
      ctx.arc(cx, cy, 24 + Math.sin(t * 1.4) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(229, 205, 169, 0.7)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy);
      ctx.lineTo(cx + 12, cy);
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx, cy + 12);
      ctx.stroke();
    };

    const drawDisputes = (t, px, py) => {
      // Dramatic architectural chronology strata & precision sweep line
      const count = 20;
      const horizonY = h * 0.52 + (py - h * 0.5) * 0.07;
      for (let i = 0; i < count; i++) {
        const y = h * (0.08 + (i / (count - 1)) * 0.84);
        const dist = Math.abs(y - horizonY) / (h * 0.5);
        const isMain = i === 9 || i === 10;
        ctx.beginPath();
        ctx.moveTo(0, y);
        const sweepX = ((t * 110 + i * 95) % (w + 220)) - 110;
        ctx.lineTo(w, y);
        ctx.strokeStyle = isMain
          ? 'rgba(208, 99, 58, 0.5)'
          : `rgba(229, 205, 169, ${0.06 + (1 - dist) * 0.2})`;
        ctx.lineWidth = isMain ? 1.5 : 0.7;
        ctx.stroke();

        // Moving evidentiary tick along each stratum
        ctx.beginPath();
        ctx.arc(sweepX, y, isMain ? 3.2 : 1.8, 0, Math.PI * 2);
        ctx.fillStyle = isMain ? '#D0633A' : 'rgba(202, 174, 121, 0.45)';
        ctx.fill();
      }
      // Vertical cursor-linked chronograph line
      const vx = Math.max(w * 0.45, Math.min(w * 0.92, px));
      ctx.beginPath();
      ctx.moveTo(vx, 0);
      ctx.lineTo(vx, h);
      ctx.strokeStyle = 'rgba(229, 205, 169, 0.28)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const render = () => {
      // Smooth cursor interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      const px = pointer.x * w;
      const py = pointer.y * h;

      ctx.clearRect(0, 0, w, h);

      // Atmospheric directional vignette so text on the left always stays razor crisp
      const grad = ctx.createRadialGradient(w * 0.76, h * 0.45, w * 0.05, w * 0.65, h * 0.5, w * 0.75);
      grad.addColorStop(0, '#1E3B37');
      grad.addColorStop(0.55, '#142A27');
      grad.addColorStop(1, '#0C1B19');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      modeBlend += (active - modeBlend) * 0.1;
      if (active === 0) drawMining(time, px, py);
      else if (active === 1) drawEnergy(time, px, py);
      else if (active === 2) drawCorporate(time, px, py);
      else drawDisputes(time, px, py);

      // Subtle left-side scrim guarantees WCAG AAA contrast behind headline copy
      const scrim = ctx.createLinearGradient(0, 0, w * 0.64, 0);
      scrim.addColorStop(0, 'rgba(12, 27, 25, 0.88)');
      scrim.addColorStop(0.62, 'rgba(12, 27, 25, 0.52)');
      scrim.addColorStop(1, 'rgba(12, 27, 25, 0)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, w * 0.64, h);

      if (!reduce) {
        time += 0.014;
        raf = requestAnimationFrame(render);
      }
    };

    const onPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointer.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      pointer.active = true;
    };

    const refit = () => {
      resize();
      if (reduce) render();
    };
    if (reduce) still = render;

    resize();
    render();
    window.addEventListener('resize', refit);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', refit);
      window.removeEventListener('pointermove', onPointer);
    };
  });
</script>

<canvas class="hero-canvas" bind:this={canvas} aria-hidden="true"></canvas>
