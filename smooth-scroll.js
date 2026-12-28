/* Scroll suave com inércia — mesmo espírito do portfólio, um pouco
   menos intenso (lerp 0,07 e amplificação 1,05 contra 0,042 e 1,24
   de lá): deslize elegante, porém mais curto e controlado.
   Só a roda do mouse/trackpad na rolagem principal da página.
   Botão do meio (autoscroll nativo), barra de rolagem, toque,
   teclado, âncoras/rotas do app e rolagem interna de painéis
   (sumário, conversa da IA, editores, tabelas, diálogos) mandam:
   o efeito cede na hora e sincroniza a posição. */
(() => {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!matchMedia("(pointer: fine)").matches) return;
  const root = document.documentElement;
  const maxY = () => Math.max(0, root.scrollHeight - innerHeight);
  const clamp = y => Math.min(maxY(), Math.max(0, y));
  let target = scrollY, expected = scrollY, raf = 0;
  let autoscroll = false, middleDownAt = 0; // botão do meio: navegador no comando
  const cancel = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    target = expected = scrollY;
  };
  const step = () => {
    raf = 0;
    const diff = target - scrollY;
    if (Math.abs(diff) < 0.5) { expected = target; scrollTo(0, target); return; }
    expected = scrollY + diff * 0.07; // deslize mais curto que o do portfólio
    scrollTo(0, expected);
    raf = requestAnimationFrame(step);
  };
  /* o evento nasceu dentro de um painel com rolagem própria que ainda
     pode rolar nessa direção? então a rolagem é dele, não da página */
  const painelRolavel = (el, deltaY) => {
    for (let n = el; n && n !== document.body && n !== root; n = n.parentElement) {
      if (n.nodeType !== 1) continue;
      const oy = getComputedStyle(n).overflowY;
      if ((oy === "auto" || oy === "scroll") && n.scrollHeight > n.clientHeight + 1) {
        const podeDescer = n.scrollTop + n.clientHeight < n.scrollHeight - 1;
        const podeSubir = n.scrollTop > 0;
        if ((deltaY > 0 && podeDescer) || (deltaY < 0 && podeSubir)) return true;
      }
    }
    return false;
  };
  addEventListener("wheel", e => {
    if (autoscroll || e.ctrlKey || e.metaKey) return; // autoscroll/zoom nativos
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // gesto horizontal é do navegador/painel
    if (e.target.closest("textarea, .CodeMirror, dialog, .mapa-palco")) return;
    if (painelRolavel(e.target, e.deltaY)) return;
    if (maxY() <= 0) return; // página sem rolagem: nada a suavizar
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
    target = clamp(target + e.deltaY * unit * 1.05);
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: false });
  /* botão do meio: nunca interceptar; alterna o modo autoscroll */
  addEventListener("mousedown", e => {
    if (e.button === 1) {
      autoscroll = !autoscroll;
      middleDownAt = performance.now();
      cancel();
      return;
    }
    if (autoscroll) { autoscroll = false; cancel(); }
  }, true);
  /* segurar o botão do meio e arrastar: ao soltar, volta o smooth */
  addEventListener("mouseup", e => {
    if (e.button === 1 && autoscroll && performance.now() - middleDownAt > 350) {
      autoscroll = false; cancel();
    }
  }, true);
  addEventListener("keydown", e => {
    if (e.key === "Escape" && autoscroll) { autoscroll = false; cancel(); }
    /* teclado rolando a página manda: cancela o deslize em curso */
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key) &&
        !e.target.closest("input, textarea, select, [contenteditable]")) cancel();
  }, true);
  /* rolagem feita por fora (autoscroll, barra, teclado, toque, troca de
     rota do app): se a posição real fugir do esperado, cede e sincroniza */
  addEventListener("scroll", () => {
    if (autoscroll || !raf) { target = expected = scrollY; return; }
    if (Math.abs(scrollY - expected) > 4) cancel();
  }, { passive: true });
  addEventListener("resize", () => { target = clamp(target); }, { passive: true });
})();
