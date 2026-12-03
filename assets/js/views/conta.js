import { dados, usuario, sair, alterar, apagarProgresso } from "../store.js";
import { CONFIG } from "../../../config.js";
import { esc, toast, rerender, dataBR, TOTAL_MAPAS } from "../ui.js";

export function conta() {
  const st = dados();
  const feitos = Object.values(st.mapas).filter(m => m.estudado).length;
  return {
    html: `
    <div class="page-head"><span class="eyebrow">Minha conta</span><h1>${esc(usuario())}</h1>
    <p>Estudando desde ${dataBR(st.criadoEm)} · ${feitos}/${TOTAL_MAPAS} mapas · ${st.simulados.filter(s => s.fim).length} simulados</p></div>

    <div class="card">
      <span class="eyebrow">Onde fica seu progresso</span>
      <p style="margin-top:6px">Seu progresso fica salvo <b>neste navegador</b>, ligado ao seu e-mail. Para continuar de onde parou, entre sempre com o mesmo e-mail e no mesmo navegador.</p>
      <p class="muted small" style="margin-top:8px">Vai trocar de celular ou computador? Baixe uma cópia do progresso aqui e restaure no outro aparelho. Limpar os dados do navegador apaga o progresso.</p>
      <div class="row" style="margin-top:12px;flex-wrap:wrap">
        <button class="btn ghost sm" data-exportar>Baixar cópia do progresso</button>
        <label class="btn ghost sm">Restaurar cópia<input type="file" accept="application/json,.json" data-importar class="sr"></label>
      </div>
    </div>

    ${CONFIG.suporteWhatsapp ? `<div class="card"><span class="eyebrow">Suporte</span><p style="margin-top:6px">Alguma dúvida sobre a plataforma?</p><a class="btn sm" style="margin-top:10px" href="https://wa.me/${esc(CONFIG.suporteWhatsapp)}" target="_blank" rel="noopener">Falar no WhatsApp</a></div>` : ""}

    <div class="card between">
      <div><span class="eyebrow">Aparência</span><p style="margin-top:4px">Tema ${document.documentElement.dataset.tema === "escuro" ? "escuro" : "claro"} ativado.</p></div>
      <button class="btn ghost sm" data-tema-btn>${document.documentElement.dataset.tema === "escuro" ? "Usar tema claro" : "Usar tema escuro"}</button>
    </div>

    <div class="card stack">
      <button class="btn dark" data-sair>Sair</button>
      <button class="btn danger" data-apagar>Apagar todo o meu progresso</button>
    </div>`,
    mount(root) {
      root.querySelector("[data-sair]").onclick = () => { sair(); location.hash = "#/"; rerender(); };
      root.querySelector("[data-apagar]").onclick = () => {
        if (!confirm("Apagar todo o progresso deste e-mail neste navegador? Mapas estudados, revisões e simulados serão perdidos. Essa ação não pode ser desfeita.")) return;
        apagarProgresso();
        toast("Progresso apagado.");
        rerender();
      };
      root.querySelector("[data-exportar]").onclick = () => {
        const blob = new Blob([JSON.stringify({ email: usuario(), exportadoEm: new Date().toISOString(), dados: dados() })], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `revisa-guarda-progresso-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      };
      root.querySelector("[data-importar]").onchange = async e => {
        const f = e.target.files[0];
        if (!f) return;
        try {
          const j = JSON.parse(await f.text());
          if (!j.dados || !j.dados.mapas) throw 0;
          if (!confirm("Restaurar esta cópia? O progresso atual deste navegador será substituído.")) return;
          alterar(s => { Object.keys(s).forEach(k => delete s[k]); Object.assign(s, j.dados); });
          toast("Progresso restaurado.");
          rerender();
        } catch { toast("Arquivo inválido. Use a cópia baixada na plataforma."); }
      };
    }
  };
}
