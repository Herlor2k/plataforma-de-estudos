// Repetição espaçada (mesmo princípio do Anki, simplificado).
// Notas: 0 = Errei, 1 = Difícil, 2 = Bom, 3 = Fácil.
const MIN = 60e3;
const DIA = 864e5;

export const inicioDoDia = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
export const chaveDia = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

function proximoIntervalo(c, g) {
  if (g === 0) return 0;
  if (!c || !c.reps) return [0, 1, 3, 7][g];
  const iv = c.intervalo || 1, ease = c.facilidade || 2.5;
  if (g === 1) return Math.max(1, Math.round(iv * 1.2));
  if (g === 2) return Math.max(iv + 1, Math.round(iv * ease));
  return Math.max(iv + 2, Math.round(iv * ease * 1.3));
}

export function avaliar(cartao, g, agora = Date.now()) {
  const c = Object.assign({ reps: 0, facilidade: 2.5, intervalo: 0, erros: 0 }, cartao || {});
  if (g === 0) {
    c.erros++;
    c.reps = 0;
    c.intervalo = 0;
    c.facilidade = Math.max(1.3, c.facilidade - 0.2);
    c.vence = agora + 10 * MIN;
  } else {
    const dias = proximoIntervalo(cartao, g);
    if (g === 1) c.facilidade = Math.max(1.3, c.facilidade - 0.15);
    if (g === 3) c.facilidade = Math.min(3.2, c.facilidade + 0.15);
    c.intervalo = dias;
    c.reps++;
    c.vence = inicioDoDia(agora) + dias * DIA;
  }
  c.ultima = agora;
  return c;
}

export function rotulo(cartao, g) {
  if (g === 0) return "10 min";
  const d = proximoIntervalo(cartao, g);
  if (d < 30) return d === 1 ? "1 dia" : `${d} dias`;
  const m = Math.round(d / 30);
  return m === 1 ? "1 mês" : `${m} meses`;
}

export const venceu = (c, agora = Date.now()) => c && c.vence <= agora;
