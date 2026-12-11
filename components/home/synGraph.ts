// Graphe du haut de page, porté de la maquette V12 (synGraph).
// Disque de grappes en étoile, points pleins, liens fins, relais colorés des cinq agents.
// Le nœud « visiteur » (addVisitor) sert sur /merci : l'inscrit y apparaît, relié au graphe.

type Opts = { seed: number; size: number; cx: number; cy: number; scale: number; labels: boolean; relays: boolean; interactive: boolean };
type GNode = { x: number; y: number; c: number; title: string; hub?: boolean; hub2?: boolean; loose?: boolean; visitor?: boolean; born?: number; ph: number; lit: number; litC: string };
type Relay = { path: number[]; color: string; t0: number; seg: number };

export function synGraph(cv: HTMLCanvasElement, opts: Partial<Opts> = {}): { destroy: () => void; addVisitor: (title: string) => void } {
  const o: Opts = { seed: 7, size: 1, cx: 0.5, cy: 0.5, scale: 1, labels: true, relays: true, interactive: true, ...opts };
  let s = o.seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const INK = "29,25,23", TERRA = "#CC7C5E";
  const AG = ["#CC7C5E", "#507A95", "#4D9B8B", "#8D62AE", "#D19B31"];
  const FAM = ["#CC7C5E", "#B8B2AD", "#8F8984", "#CC7C5E", "#CFCAC5", "#6F6964", "#CC7C5E", "#B8B2AD", "#8F8984"];
  const NAMES = ["Projets", "Clients", "Procédures", "Réunions", "Veille", "Contrats", "Formations", "Retours d’expérience", "Idées"];
  const LEAF = ["Compte rendu", "Note de mission", "Fiche procédure", "Contrat cadre", "Retour d’expérience", "Support de formation", "Analyse", "Décision", "Note de lecture", "Plan de reprise"];
  const N: GNode[] = [], E: [number, number][] = [], deg: number[] = [];
  const add = (n: Omit<GNode, "ph" | "lit" | "litC">) => { N.push({ ...n, ph: 0, lit: 0, litC: TERRA }); deg.push(0); return N.length - 1; };
  const link = (a: number, b: number) => { if (a === b) return; E.push([a, b]); deg[a]++; deg[b]++; };
  const k = o.size;
  const SIZES = [46, 34, 28, 40, 22, 18, 26, 30, 16].map(v => Math.max(6, Math.round(v * k)));
  const hubs: number[] = [];
  SIZES.forEach((cnt, c) => {
    const th = (c / SIZES.length) * Math.PI * 2 + rnd() * 0.4, r = c === 0 ? 0.05 : 0.35 + rnd() * 0.25;
    const h = add({ x: Math.cos(th) * r, y: Math.sin(th) * r, c, hub: true, title: NAMES[c] }); hubs.push(h);
    const subs: number[] = [];
    for (let i = 0; i < cnt; i++) {
      const a = rnd() * 6.283, d = 0.04 + rnd() * 0.05, hn = N[h];
      const l = add({ x: hn.x + Math.cos(a) * d, y: hn.y + Math.sin(a) * d, c, title: LEAF[Math.floor(rnd() * LEAF.length)] });
      if (subs.length > 2 && rnd() < 0.22) link(l, subs[Math.floor(rnd() * subs.length)]); else link(h, l);
      if (rnd() < 0.12) subs.push(l);
    }
    // un hub secondaire dans les plus grosses grappes
    if (cnt > 25) {
      const hn = N[h], s2 = add({ x: hn.x + 0.08, y: hn.y + 0.05, c, hub2: true, title: NAMES[c] + " — archives" }); link(h, s2);
      for (let i = 0; i < Math.round(cnt * 0.35); i++) { const l = add({ x: N[s2].x + (rnd() - 0.5) * 0.08, y: N[s2].y + (rnd() - 0.5) * 0.08, c, title: LEAF[Math.floor(rnd() * LEAF.length)] }); link(s2, l); }
    }
  });
  for (let i = 0; i < hubs.length; i++) for (let j = i + 1; j < hubs.length; j++) if (rnd() < 0.42) link(hubs[i], hubs[j]);
  const total = N.length;
  for (let t = 0; t < Math.round(total * 0.16); t++) { const a = Math.floor(rnd() * total), b = hubs[Math.floor(rnd() * hubs.length)]; if (N[a].c !== N[b].c) link(a, b); }
  // quelques chaînes libres sur le pourtour, comme des notes orphelines
  for (let t = 0; t < Math.round(14 * k); t++) {
    const a = rnd() * 6.283, x = Math.cos(a) * 0.95, y = Math.sin(a) * 0.95;
    let prev = add({ x, y, c: 1 + (t % 3), title: LEAF[t % LEAF.length], loose: true });
    for (let q = 0; q < 1 + Math.floor(rnd() * 3); q++) { const n2 = add({ x: x + (rnd() - 0.5) * 0.06, y: y + (rnd() - 0.5) * 0.06, c: 1 + (t % 3), title: LEAF[(t + q) % LEAF.length], loose: true }); link(prev, n2); prev = n2; }
  }
  // disposition par forces, calculée une fois (répulsion par grille)
  const M = N.length, VX = new Float32Array(M), VY = new Float32Array(M);
  const adjL: number[][] = N.map(() => []); E.forEach(([a, b]) => { adjL[a].push(b); adjL[b].push(a); });
  for (let it = 0; it < 360; it++) {
    const cool = 1 - it / 360, cell = 0.2, grid = new Map<string, number[]>();
    N.forEach((n, i) => { const key = Math.floor(n.x / cell) + "," + Math.floor(n.y / cell); (grid.get(key) || grid.set(key, []).get(key)!).push(i); });
    N.forEach((a, i) => {
      const gx = Math.floor(a.x / cell), gy = Math.floor(a.y / cell);
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        const b0 = grid.get(gx + dx + "," + (gy + dy)); if (!b0) continue;
        for (const j of b0) {
          if (j <= i) continue; const b = N[j]; let ux = a.x - b.x, uy = a.y - b.y; const d2 = ux * ux + uy * uy + 1e-5;
          if (d2 > cell * cell) continue; const big = a.hub || b.hub ? 3 : 1, f = (0.00016 * big) / d2; ux *= f; uy *= f; VX[i] += ux; VY[i] += uy; VX[j] -= ux; VY[j] -= uy;
        }
      }
    });
    for (let h = 0; h < hubs.length; h++) for (let g = h + 1; g < hubs.length; g++) { const a = N[hubs[h]], b = N[hubs[g]]; const ux = a.x - b.x, uy = a.y - b.y; const d2 = ux * ux + uy * uy + 1e-4, f = 0.003 / d2; VX[hubs[h]] += ux * f; VY[hubs[h]] += uy * f; VX[hubs[g]] -= ux * f; VY[hubs[g]] -= uy * f; }
    for (const [i, j] of E) {
      const a = N[i], b = N[j], L = a.hub && b.hub ? 0.5 : a.hub || b.hub || a.hub2 || b.hub2 ? 0.1 : 0.06;
      const ux = b.x - a.x, uy = b.y - a.y, d = Math.hypot(ux, uy) || 1e-4, f = ((d - L) * (a.hub && b.hub ? 0.004 : 0.05)) / d; VX[i] += ux * f; VY[i] += uy * f; VX[j] -= ux * f; VY[j] -= uy * f;
    }
    N.forEach((n, i) => {
      const r = Math.hypot(n.x, n.y), g = n.loose ? 0 : 0.0025 + Math.max(0, r - 0.9) * 0.04; VX[i] -= (n.x / (r || 1)) * g; VY[i] -= (n.y / (r || 1)) * g;
      const m = 0.03 * cool + 0.002; n.x += Math.max(-m, Math.min(m, VX[i])); n.y += Math.max(-m, Math.min(m, VY[i])); VX[i] *= 0.55; VY[i] *= 0.55;
    });
  }
  const rs = N.filter(n => !n.loose).map(n => Math.hypot(n.x, n.y)).sort((a, b) => a - b), R = rs[Math.floor(rs.length * 0.985)] || 1;
  N.forEach(n => { if (n.loose) { const r = Math.hypot(n.x, n.y) || 1; n.x = (n.x / r) * 1.08 * R; n.y = (n.y / r) * 1.08 * R; } });
  N.forEach(n => { n.x /= R; n.y /= R; n.ph = rnd() * 6.283; n.lit = 0; n.litC = TERRA; });

  const ctx = cv.getContext("2d")!;
  // next/font renomme Inter : on reprend la famille calculée du canvas.
  const FONT = getComputedStyle(cv).fontFamily || "system-ui, sans-serif";
  let W = 0, H = 0, dpr = 1;
  const size = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let t = 0, last = performance.now(), visible = true, raf = 0, hover = -1, px = -1e4, py = -1e4, mx = 0, my = 0, ax = 0, ay = 0;
  const relays: Relay[] = []; let nextRelay = 500, vR = 8;
  const ease = (x: number) => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const startRelay = (from: number, color: string) => {
    const path = [from]; let cur = from;
    for (let q = 0; q < 4; q++) { const nb = adjL[cur].filter(x => path.indexOf(x) < 0); if (!nb.length) break; cur = nb[Math.floor(rnd() * nb.length)]; path.push(cur); }
    relays.push({ path, color, t0: t, seg: 460 });
  };
  let P: { x: number; y: number }[] = [];
  const project = () => {
    const a = t * 0.000018, ca = Math.cos(a), sa = Math.sin(a), rad = Math.min(W, H) * 0.47 * o.scale, cx = W * o.cx + ax * 14, cy = H * o.cy + ay * 10;
    P = N.map(n => { const wob = still ? 0 : 0.006, x = n.x + Math.sin(t * 0.0006 + n.ph) * wob, y = n.y + Math.cos(t * 0.0005 + n.ph) * wob; return { x: cx + (x * ca - y * sa) * rad, y: cy + (x * sa + y * ca) * rad }; });
  };
  const radius = (i: number) => { const n = N[i]; return n.visitor ? vR : n.hub ? 4 + Math.sqrt(deg[i]) * 0.75 : n.hub2 ? 3.2 + Math.sqrt(deg[i]) * 0.4 : 1.9 + Math.min(1.6, deg[i] * 0.25); };
  const draw = () => {
    project(); ctx.clearRect(0, 0, W, H);
    const hl = hover >= 0 ? new Set([hover].concat(adjL[hover])) : null;
    ctx.lineWidth = 0.6; ctx.strokeStyle = "rgba(" + INK + "," + (hl ? 0.08 : 0.16) + ")"; ctx.beginPath();
    for (const [i, j] of E) { ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[j].x, P[j].y); } ctx.stroke();
    if (hl) { ctx.lineWidth = 1; ctx.strokeStyle = "rgba(" + INK + ",.5)"; ctx.beginPath(); adjL[hover].forEach(j => { ctx.moveTo(P[hover].x, P[hover].y); ctx.lineTo(P[j].x, P[j].y); }); ctx.stroke(); }
    ctx.lineCap = "round";
    for (let r = relays.length - 1; r >= 0; r--) {
      const R0 = relays[r], el = (t - R0.t0) / R0.seg, n = R0.path.length - 1;
      if (el > n + 1.2) { relays.splice(r, 1); continue; } ctx.strokeStyle = R0.color; ctx.fillStyle = R0.color; ctx.lineWidth = 1.8;
      for (let q = 0; q < n; q++) {
        const e = Math.max(0, Math.min(1, el - q)), gone = Math.max(0, Math.min(1, el - q - 1.2)); if (e <= 0 || gone >= 1) continue;
        const p = P[R0.path[q]], p2 = P[R0.path[q + 1]]; ctx.globalAlpha = 0.9 * (1 - gone);
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + (p2.x - p.x) * e, p.y + (p2.y - p.y) * e); ctx.stroke();
        if (e >= 1) { const nn = N[R0.path[q + 1]]; if (nn.lit < 0.2) { nn.lit = 1; nn.litC = R0.color; } } else { ctx.beginPath(); ctx.arc(p.x + (p2.x - p.x) * e, p.y + (p2.y - p.y) * e, 2.8, 0, 7); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    }
    let best = -1, bd = 14 * 14;
    for (let i = 0; i < N.length; i++) {
      const n = N[i], p = P[i], r = radius(i) * Math.max(0.85, o.scale);
      const dd = (p.x - px) * (p.x - px) + (p.y - py) * (p.y - py); if (dd < bd) { bd = dd; best = i; }
      ctx.globalAlpha = hl && !hl.has(i) ? 0.35 : 1;
      ctx.fillStyle = n.visitor ? TERRA : n.lit > 0.02 ? n.litC : FAM[n.c % FAM.length];
      let rr = r + (n.lit > 0.02 ? n.lit * 1.6 : 0);
      if (n.visitor) {
        const age = still ? 9999 : t - (n.born ?? 0); rr = r * ease(Math.min(1, age / 650));
        ctx.save(); ctx.strokeStyle = TERRA;
        for (const d of [0, 380]) { const a2 = (age - d) / 1700; if (a2 > 0 && a2 < 1) { ctx.globalAlpha = 0.55 * (1 - a2); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, r + 4 + a2 * 46, 0, 7); ctx.stroke(); } }
        if (age > 1400) { const h = (Math.sin((age - 1400) * 0.0026) + 1) / 2; ctx.globalAlpha = 0.14 + 0.1 * h; ctx.fillStyle = TERRA; ctx.beginPath(); ctx.arc(p.x, p.y, r + 5 + h * 3, 0, 7); ctx.fill(); }
        ctx.restore(); ctx.fillStyle = TERRA;
      }
      ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.1, rr), 0, 7); ctx.fill();
      if (n.visitor) { ctx.lineWidth = 2; ctx.strokeStyle = "rgb(" + INK + ")"; ctx.stroke(); }
      if (n.lit > 0) n.lit = Math.max(0, n.lit - 0.012);
    }
    ctx.globalAlpha = 1;
    const label = (i: number, text: string, strong: boolean) => {
      const p = P[i]; ctx.font = (strong ? "500 " : "400 ") + "12.5px " + FONT;
      const x = p.x + radius(i) + 6, y = p.y + 4; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(255,255,255,.92)"; ctx.strokeText(text, x, y);
      ctx.fillStyle = strong ? "rgb(" + INK + ")" : "rgba(" + INK + ",.72)"; ctx.fillText(text, x, y);
    };
    N.forEach((n, i) => {
      if (!n.visitor) return; const p = P[i], age = still ? 9999 : t - (n.born ?? 0); if (age < 300) return;
      ctx.save(); ctx.globalAlpha = Math.min(1, (age - 300) / 400); ctx.font = "600 15px " + FONT;
      const tw = ctx.measureText(n.title).width, right = p.x + radius(i) + 9, x = right + tw > W * 0.9 ? p.x - radius(i) - 9 - tw : right, y = p.y + 5;
      ctx.lineWidth = 5; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.strokeText(n.title, x, y); ctx.fillStyle = "rgb(" + INK + ")"; ctx.fillText(n.title, x, y); ctx.restore();
    });
    if (o.labels) hubs.slice(0, 6).forEach(h => label(h, N[h].title, false));
    if (o.interactive) { hover = best; if (hover >= 0 && !N[hover].visitor && !(o.labels && hubs.slice(0, 6).indexOf(hover) >= 0)) label(hover, N[hover].title, true); }
  };
  const loop = (now: number) => {
    const dt = Math.max(0, Math.min(48, now - last)); last = now;
    if (visible) {
      t += dt; ax += (mx - ax) * 0.04; ay += (my - ay) * 0.04;
      if (o.relays && t > nextRelay) { startRelay(hubs[Math.floor(rnd() * hubs.length)], AG[Math.floor(rnd() * AG.length)]); nextRelay = t + 1300 + rnd() * 900; }
      draw();
    }
    raf = requestAnimationFrame(loop);
  };
  const ro = new ResizeObserver(() => { size(); if (still) draw(); }); size(); ro.observe(cv);
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(cv);
  const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; mx = px / r.width - 0.5; my = py / r.height - 0.5; if (still) draw(); };
  const leave = () => { px = py = -1e4; mx = my = 0; if (still) draw(); };
  if (o.interactive) { cv.addEventListener("pointermove", move); cv.addEventListener("pointerleave", leave); }
  if (still) draw(); else raf = requestAnimationFrame(loop);
  return {
    addVisitor: (title: string) => {
      vR = Math.max(...hubs.map(h => radius(h))) + 3;
      const i = add({ x: 0.12, y: -0.1, c: 0, visitor: true, title: title || "Vous", born: t }); adjL.push([]);
      [hubs[0], hubs[2], hubs[3]].forEach(h => { E.push([i, h]); adjL[i].push(h); adjL[h].push(i); deg[i]++; });
      if (!still) { startRelay(i, TERRA); setTimeout(() => startRelay(i, "#507A95"), 500); } else draw();
    },
    destroy: () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerleave", leave); },
  };
}
