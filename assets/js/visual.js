// Elementos visuais da plataforma: logo, ilustração de Campinas, anel de progresso,
// medidor (nota prevista), radar, mapa de calor, confete e imagem para compartilhar.
import { esc } from "./ui.js";

// ---------- logo da Revisa Guarda ----------
const SIMBOLO = "M40 17C95.8 42 192.4 69.2 212 133C230.5 69.6 329.8 40.4 384 17L384 204C324.3 240.2 268.6 283.2 212 324C159.8 283.6 102.6 249 40 227ZM84 80.5C126 98.8 169.1 117.4 205 146.5L212 237L219 146.5C254.4 117.2 296.7 97.7 339 80.5L339 173C293.4 199.3 252.8 234.2 212 267.5C173.1 237.1 129.3 214.6 84 195.5ZM84 254C89.9 267.4 99.1 279.3 109 290L212 359.5L315 289.5C325.7 279.4 332.9 265.8 340 253L340 322L212 409.5L84 322Z";
// só o símbolo (livro + divisa)
export function selo(tam = 48, { cor = "#B0EC2E" } = {}) {
  return `<svg class="selo" xmlns="http://www.w3.org/2000/svg" width="${tam}" height="${(tam * 1.141).toFixed(1)}" viewBox="40 17 344 392.5" aria-hidden="true"><path fill="${cor}" d="${SIMBOLO}"/></svg>`;
}
// símbolo + nome, para fundos escuros. tam = tamanho da letra em px
export function logo(tam = 20) {
  return `<span class="logo-rg" style="font-size:${tam}px">${selo(tam * 1.42)}<span><b>Revisa Guarda</b><small>CAMPINAS</small></span></span>`;
}

// ---------- ilustração de Campinas (traço) ----------
// traco: cor do contorno · fundo: preenchimento claro · copa: cor das árvores
export function skyline({ traco = "#13722F", fundo = "#F1FAF2", janela = "#F7FCF8", copa = "#E3F4E6", classe = "f-sky" } = {}) {
  return `<svg class="${classe}" viewBox="0 0 440 210" fill="none" stroke="${traco}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 196h428" stroke-width="2.5"/>
  <g fill="${fundo}">
    <rect x="150" y="62" width="34" height="134"/><rect x="186" y="40" width="30" height="156"/><rect x="104" y="96" width="40" height="100"/>
  </g>
  <path d="M156 74h22M156 88h22M156 102h22M156 116h22M156 130h22M156 144h22M192 54h18M192 68h18M192 82h18M192 96h18M192 110h18M192 124h18M110 110h28M110 124h28M110 138h28" stroke-width="1.4"/>
  <g fill="${janela}">
    <path d="M236 196V118h150v78"/><path d="M228 118h166l-10-14H238z"/>
    <path d="M292 104V58h38v46"/><path d="M286 58h50l-25-22z"/><path d="M302 36v-12h18v12"/><path d="M311 24v-10"/>
  </g>
  <circle cx="311" cy="76" r="9"/><path d="M311 70v6l4 3"/>
  <path d="M250 196v-40a8 8 0 0 1 16 0v40M276 196v-40a8 8 0 0 1 16 0v40M330 196v-40a8 8 0 0 1 16 0v40M356 196v-40a8 8 0 0 1 16 0v40M300 196v-46a11 11 0 0 1 22 0v46" stroke-width="1.6"/>
  <path d="M244 134h134M244 142h134" stroke-width="1.2"/>
  <g stroke-width="1.8">
    <path d="M60 196c2-40 4-70 2-100"/><path d="M62 98c-14-6-30-4-40 6M62 98c-8-14-22-20-36-16M62 98c4-16 16-26 32-26M62 98c14-6 30-2 38 10M62 98c10 4 18 14 20 26"/>
    <path d="M412 196c-2-34-4-60-2-86"/><path d="M410 112c-12-6-26-4-34 6M410 112c-6-12-18-18-30-14M410 112c4-14 14-22 28-22M410 112c12-4 22 0 28 8"/>
  </g>
  <g fill="${copa}" stroke-width="1.6">
    <circle cx="20" cy="176" r="16"/><circle cx="40" cy="168" r="18"/><circle cx="92" cy="178" r="14"/><circle cx="222" cy="178" r="14"/><circle cx="394" cy="176" r="15"/><circle cx="430" cy="182" r="12"/>
  </g>
</svg>`;
}
// versão para fundo verde-escuro
export const skylineEscuro = (classe = "sky-hero") =>
  skyline({ traco: "#95D34B", fundo: "rgba(149,211,75,.10)", janela: "rgba(255,255,255,.06)", copa: "rgba(149,211,75,.16)", classe });

// ---------- anel de progresso ----------
export function anel(pct, { tam = 150, espessura = 14, cor = "var(--cta)", trilho = "var(--anel-trilho)", centro = "", sub = "" } = {}) {
  const r = (tam - espessura) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return `<div class="anel" style="width:${tam}px;height:${tam}px">
    <svg width="${tam}" height="${tam}" viewBox="0 0 ${tam} ${tam}" aria-hidden="true">
      <circle cx="${tam / 2}" cy="${tam / 2}" r="${r}" fill="none" stroke="${trilho}" stroke-width="${espessura}"/>
      <circle class="anel-valor" cx="${tam / 2}" cy="${tam / 2}" r="${r}" fill="none" stroke="${cor}" stroke-width="${espessura}" stroke-linecap="round"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" style="--c0:${c.toFixed(1)}" transform="rotate(-90 ${tam / 2} ${tam / 2})"/>
    </svg>
    <div class="anel-centro">${centro}${sub ? `<small>${sub}</small>` : ""}</div>
  </div>`;
}

// ---------- medidor (velocímetro) ----------
export function medidor(valor, max, { rotulo = "", vazio = false } = {}) {
  const W = 220, H = 128, cx = 110, cy = 112, r = 88;
  const p = vazio ? 0 : Math.max(0, Math.min(1, valor / max));
  const pt = a => [cx + r * Math.cos(Math.PI * (1 - a)), cy - r * Math.sin(Math.PI * (1 - a))];
  const arco = (a0, a1) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const ang = Math.PI * (1 - p), nx = cx + (r - 16) * Math.cos(ang), ny = cy - (r - 16) * Math.sin(ang);
  return `<svg class="medidor" viewBox="0 0 ${W} ${H}" aria-label="${esc(rotulo)}">
    <path d="${arco(0, .5)}" stroke="#e0a100" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="${arco(.5, .7)}" stroke="#95D34B" stroke-width="16" fill="none" opacity=".9"/>
    <path d="${arco(.7, 1)}" stroke="#22c55e" stroke-width="16" fill="none" stroke-linecap="round"/>
    ${vazio ? "" : `<line class="agulha" x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" style="transform-origin:${cx}px ${cy}px;--ag:${(-p * 180).toFixed(1)}deg"/>`}
    <circle cx="${cx}" cy="${cy}" r="8" fill="var(--ink)"/>
  </svg>`;
}

// ---------- radar ----------
// eixos: [{ nome, pct, cor }]
export function radar(eixos, { tam = 260 } = {}) {
  const c = tam / 2, R = tam / 2 - 46, n = eixos.length;
  const pt = (i, f) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [c + R * f * Math.cos(a), c + R * f * Math.sin(a)]; };
  const grade = [.25, .5, .75, 1].map(f => `<polygon points="${eixos.map((_, i) => pt(i, f).map(v => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="var(--line)" stroke-width="1"/>`).join("");
  const raios = eixos.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${c}" y1="${c}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--line)"/>`; }).join("");
  const area = eixos.map((e, i) => pt(i, Math.max(.04, e.pct / 100)).map(v => v.toFixed(1)).join(",")).join(" ");
  const pontos = eixos.map((e, i) => { const [x, y] = pt(i, Math.max(.04, e.pct / 100)); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${e.cor}" stroke="#fff" stroke-width="2"/>`; }).join("");
  const rot = eixos.map((e, i) => {
    const [x, y] = pt(i, 1.24), anc = Math.abs(x - c) < 8 ? "middle" : x > c ? "start" : "end";
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anc}" dominant-baseline="middle" font-size="15" font-weight="700" fill="var(--ink)">${esc(e.nome)}</text>
            <text x="${x.toFixed(1)}" y="${(y + 17).toFixed(1)}" text-anchor="${anc}" dominant-baseline="middle" font-size="14" font-weight="700" fill="${e.cor}">${e.pct}%</text>`;
  }).join("");
  return `<svg class="radar" viewBox="-56 0 ${tam + 112} ${tam}" role="img" aria-label="Desempenho por matéria">${grade}${raios}
    <polygon class="radar-area" points="${area}" fill="rgba(34,197,94,.22)" stroke="#16a34a" stroke-width="2.5" stroke-linejoin="round"/>${pontos}${rot}</svg>`;
}

// ---------- mapa de calor (constância) ----------
// atividade: { "AAAA-MM-DD": quantidade }
export function mapaCalor(atividade, { semanas = 18 } = {}) {
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  // começa no domingo da semana de (hoje − semanas)
  const inicio = new Date(hoje); inicio.setDate(inicio.getDate() - (semanas * 7 - 1));
  inicio.setDate(inicio.getDate() - inicio.getDay());
  const chave = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const nivel = n => (n <= 0 ? 0 : n < 5 ? 1 : n < 12 ? 2 : n < 25 ? 3 : 4);
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  let cols = "", rotulos = [], mesAnt = -1;
  for (let w = 0; ; w++) {
    const d0 = new Date(inicio); d0.setDate(d0.getDate() + w * 7);
    if (d0 > hoje) break;
    let cel = "";
    for (let i = 0; i < 7; i++) {
      const d = new Date(d0); d.setDate(d.getDate() + i);
      if (d > hoje) { cel += `<i class="hc-vazio"></i>`; continue; }
      const n = atividade[chave(d)] || 0;
      cel += `<i class="hc-${nivel(n)}" title="${d.toLocaleDateString("pt-BR")}: ${n} ${n === 1 ? "atividade" : "atividades"}"></i>`;
    }
    cols += `<div class="hc-col">${cel}</div>`;
    rotulos.push(d0.getMonth() !== mesAnt ? meses[d0.getMonth()] : "");
    mesAnt = d0.getMonth();
  }
  // não deixa dois rótulos de mês encostados (o primeiro some se o próximo vem em menos de 3 colunas)
  rotulos.forEach((r, i) => { if (r && rotulos.slice(i + 1, i + 3).some(Boolean)) rotulos[i] = ""; });
  return `<div class="hc"><div class="hc-meses">${rotulos.map(r => `<span>${r}</span>`).join("")}</div><div class="hc-grade">${cols}</div>
    <div class="hc-legenda"><span>menos</span><i class="hc-0"></i><i class="hc-1"></i><i class="hc-2"></i><i class="hc-3"></i><i class="hc-4"></i><span>mais</span></div></div>`;
}

// ---------- confete ----------
export function confete({ quantidade = 140, duracao = 2600 } = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas");
  cv.className = "confete";
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
  const cores = ["#22c55e", "#95D34B", "#1E6FC0", "#E07A12", "#7A4CC2", "#D2433F", "#e0a100"];
  const ps = Array.from({ length: quantidade }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * innerWidth * .4, y: innerHeight * .35,
    vx: (Math.random() - .5) * 11, vy: -Math.random() * 13 - 4, g: .32 + Math.random() * .1,
    w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .35,
    cor: cores[(Math.random() * cores.length) | 0]
  }));
  const t0 = performance.now();
  (function quadro(t) {
    const dt = t - t0;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = Math.max(0, 1 - Math.max(0, dt - duracao * .6) / (duracao * .4));
    for (const p of ps) {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.cor; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    if (dt < duracao) requestAnimationFrame(quadro); else cv.remove();
  })(t0);
}

// ---------- imagem para compartilhar (story 1080 × 1920) ----------
const svgImg = svg => new Promise((ok, erro) => {
  const im = new Image();
  im.onload = () => ok(im); im.onerror = erro;
  im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.includes("xmlns") ? svg : svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
});

// dados: { titulo, acertos, total, pct, medalha, blocos: [{ nome, pct, cor }], data }
export async function imagemResultado(d) {
  await document.fonts?.ready;
  try { await Promise.all([document.fonts.load('600 76px "Montserrat"', "Revisa Guarda"), document.fonts.load('700 37px "Montserrat"', "CAMPINAS")]); } catch {}
  const W = 1080, H = 1920, cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#06301b"); g.addColorStop(1, "#0b5a31");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // brilho
  const rg = x.createRadialGradient(W * .85, 260, 40, W * .85, 260, 620); rg.addColorStop(0, "rgba(149,211,75,.28)"); rg.addColorStop(1, "rgba(149,211,75,0)");
  x.fillStyle = rg; x.fillRect(0, 0, W, H);
  const fonte = (peso, tam, fam = "Barlow Condensed") => `${peso} ${tam}px "${fam}", sans-serif`;
  try { x.drawImage(await svgImg(selo(130)), 130, 120, 130, 148); } catch {}
  x.fillStyle = "#FFFFFF"; x.font = fonte(600, 84, "Montserrat"); x.fillText("Revisa Guarda", 292, 194, W - 420);
  x.fillStyle = "#B0EC2E"; x.font = fonte(700, 41, "Montserrat"); x.fillText("CAMPINAS", 294, 248);
  x.fillStyle = "#cfe3d5"; x.font = fonte(600, 34, "Inter"); x.fillText("Guarda Municipal de Campinas · Prova 21/03/2027", 130, 340, W - 260);

  x.textAlign = "center";
  x.fillStyle = "#cfe3d5"; x.font = fonte(800, 64); x.fillText("FIZ", W / 2, 520);
  x.fillStyle = "#95D34B"; x.font = fonte(800, 300); x.fillText(`${d.acertos}/${d.total}`, W / 2, 810);
  x.fillStyle = "#FFFFFF"; x.font = fonte(800, 76); x.fillText(`NO ${d.titulo.toUpperCase()}`, W / 2, 920);
  x.fillStyle = "#cfe3d5"; x.font = fonte(600, 44, "Inter"); x.fillText(`${d.pct}% de acertos · ${d.medalha}`, W / 2, 1000);

  // barras por matéria
  x.textAlign = "left";
  let y = 1090;
  for (const b of d.blocos) {
    x.fillStyle = "#FFFFFF"; x.font = fonte(700, 38, "Inter"); x.fillText(b.nome, 130, y);
    x.textAlign = "right"; x.fillText(`${b.pct}%`, W - 130, y); x.textAlign = "left";
    x.fillStyle = "rgba(255,255,255,.12)"; roundRect(x, 130, y + 22, W - 260, 26, 13); x.fill();
    x.fillStyle = b.cor; roundRect(x, 130, y + 22, Math.max(26, (W - 260) * b.pct / 100), 26, 13); x.fill();
    y += 112;
  }
  try { x.drawImage(await svgImg(skylineEscuro()), 195, H - 420, 690, 330); } catch {}
  x.textAlign = "center"; x.fillStyle = "#cfe3d5"; x.font = fonte(600, 32, "Inter"); x.fillText(d.data, W / 2, H - 42);
  return new Promise(ok => cv.toBlob(ok, "image/png"));
}
function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
