/**
 * Todo o movimento e a interação da página, em um lugar só.
 * Os componentes são HTML puro com atributos data-*; aqui eles ganham vida.
 * Sem biblioteca. Devolve a função que desliga tudo.
 */
export function iniciarMovimento(): () => void {
  const fim = new AbortController();
  const { signal } = fim;
  const observadores: IntersectionObserver[] = [];
  // A classe .anima vem do layout; o botão do rodapé tira e põe.
  // A preferência do sistema não desliga nada: no Windows ela costuma vir
  // desligada por desempenho, e o site chegava parado para quem não pediu isso.
  const calmo = !document.documentElement.classList.contains("anima");

  const um = <T extends HTMLElement>(s: string) => document.querySelector<T>(s);
  const todos = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
  const observar = (
    alvos: Element[],
    aoMudar: (entrada: IntersectionObserverEntry, o: IntersectionObserver) => void,
    opcoes?: IntersectionObserverInit,
  ) => {
    const o = new IntersectionObserver((lista) => lista.forEach((e) => aoMudar(e, o)), opcoes);
    alvos.forEach((alvo) => o.observe(alvo));
    observadores.push(o);
  };

  // Entrada dos blocos
  observar(
    todos("[data-revelar]"),
    (e, o) => {
      if (!e.isIntersecting) return;
      (e.target as HTMLElement).dataset.revelar = "visivel";
      o.unobserve(e.target);
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  // Seção atual no menu
  const links = todos<HTMLAnchorElement>("[data-nav]");
  observar(
    links.map((l) => um(l.hash)).filter((s) => s !== null),
    (e) => {
      const link = links.find((l) => l.hash === `#${e.target.id}`);
      if (e.isIntersecting) link?.setAttribute("aria-current", "true");
      else link?.removeAttribute("aria-current");
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );

  // Contagem da nota e do total (o HTML já traz o valor final)
  if (!calmo) {
    observar(
      todos("[data-contar]"),
      (e, o) => {
        if (!e.isIntersecting) return;
        o.unobserve(e.target);
        const alvo = e.target as HTMLElement;
        const valor = Number(alvo.dataset.contar);
        const casas = Number(alvo.dataset.casas ?? 0);
        const inicio = performance.now();
        const passo = (agora: number) => {
          const p = Math.min(Math.max(agora - inicio, 0) / 1400, 1);
          alvo.textContent = (valor * (1 - (1 - p) ** 4)).toLocaleString("pt-BR", {
            minimumFractionDigits: casas,
            maximumFractionDigits: casas,
          });
          if (p < 1 && !signal.aborted) requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
      },
      { threshold: 0.6 },
    );
  }

  // Botão flutuante: some no topo e quando o contato já está na tela
  const flutuante = um("[data-flutuante]");
  const cobertos = new Set<Element>();
  observar(
    [um("#inicio"), um("#contato")].filter((s) => s !== null),
    (e) => {
      if (e.isIntersecting) cobertos.add(e.target);
      else cobertos.delete(e.target);
      flutuante?.toggleAttribute("data-visivel", cobertos.size === 0);
    },
    { threshold: 0.1 },
  );

  // Rolagem: cada trecho recebe em --p quanto já andou, de 0 a 1.
  // O valor persegue o alvo com amortecimento, e é isso que dá a fluidez.
  const medidas: Record<string, (r: DOMRect, tela: number) => number> = {
    // sai por cima: 0 com o topo encostado, 1 quando some
    saida: (r) => -r.top / r.height,
    // atravessa a tela: 0 ao apontar embaixo, 1 ao sumir em cima
    passagem: (r, tela) => (tela - r.top) / (tela + r.height),
    // chega: termina um pouco antes de encostar no topo
    entrada: (r, tela) => (tela * 0.95 - r.top) / (tela * 0.75),
    // fica presa na tela enquanto a seção passa
    presa: (r, tela) => -r.top / (r.height - tela),
    // acompanha a leitura
    leitura: (r, tela) => (tela * 0.85 - r.top) / (tela * 0.4 + r.height),
  };
  const trilhas = calmo
    ? []
    : todos("[data-rolagem]").map((el) => ({
        el,
        medir: medidas[el.dataset.rolagem ?? "passagem"],
        destino: (el.dataset.destino && um(el.dataset.destino)) || el,
        variavel: el.dataset.variavel ?? "--p",
        atual: Number.NaN,
      }));
  const cabecalho = um("[data-cabecalho]");
  let quadro = 0;
  let antes = 0;
  const pintar = (agora: number) => {
    const tela = innerHeight;
    // mesma suavidade em telas de 60 ou 120 Hz
    const passo = 1 - Math.exp(-Math.min(agora - antes, 50) / 95);
    antes = agora;
    cabecalho?.toggleAttribute("data-rolou", scrollY > 16);
    let andando = false;
    const alvos = trilhas.map((t) => Math.min(1, Math.max(0, t.medir(t.el.getBoundingClientRect(), tela))));
    trilhas.forEach((t, i) => {
      const falta = alvos[i] - t.atual;
      if (falta === 0) return;
      const chegou = Number.isNaN(falta) || Math.abs(falta) < 0.0005;
      t.atual = chegou ? alvos[i] : t.atual + falta * passo;
      andando ||= !chegou;
      t.destino.style.setProperty(t.variavel, t.atual.toFixed(4));
    });
    quadro = andando ? requestAnimationFrame(pintar) : 0;
  };
  const agendar = () => {
    if (quadro) return;
    antes = performance.now() - 16;
    quadro = requestAnimationFrame(pintar);
  };
  addEventListener("scroll", agendar, { passive: true, signal });
  addEventListener("resize", agendar, { signal });
  agendar();

  // Carrossel da turma: anda sozinho, acelera com a rolagem e aceita arrastar.
  // Roda também com as animações desligadas, sem o empurrão da rolagem: por
  // isso o botão de pausa está sempre à vista.
  // Uma cópia da fila emenda o fim no começo.
  const carrossel = um("[data-carrossel]");
  const fila = um("[data-fila]");
  if (carrossel && fila) {
    const copias = [...fila.children].map((item) => {
      const copia = item.cloneNode(true) as HTMLElement;
      copia.setAttribute("aria-hidden", "true");
      return copia;
    });
    fila.append(...copias);
    const botao = um("[data-pausar]");
    const mostrarPausa = () => {
      carrossel.dataset.carrossel = pausado ? "pausado" : "andando";
      botao?.setAttribute("aria-label", pausado ? "Continuar o carrossel" : "Pausar o carrossel");
    };

    let x = 0;
    let impulso = 0;
    let volta = 0;
    let instante = 0;
    let ultimaRolagem = scrollY;
    let dedo: number | null = null;
    let pausado = carrossel.dataset.carrossel === "pausado";
    let visivel = false;
    let ciclo = 0;
    const medir = () => {
      volta = copias[0].offsetLeft - (fila.children[0] as HTMLElement).offsetLeft;
    };
    const mover = (delta: number) => {
      x = volta ? (((x + delta) % volta) + volta) % volta : 0;
      fila.style.transform = `translate3d(${-x}px, 0, 0)`;
    };
    const girar = (agora: number) => {
      const dt = Math.min(agora - instante, 50) / 1000;
      instante = agora;
      if (dedo === null) mover(((pausado ? 0 : 55) + impulso) * dt);
      impulso *= Math.exp(-dt * 3);
      ciclo = visivel ? requestAnimationFrame(girar) : 0;
    };
    medir();
    mostrarPausa();
    addEventListener("resize", medir, { signal });
    addEventListener(
      "scroll",
      () => {
        if (visivel && !pausado && !calmo) impulso = Math.min(500, impulso + Math.abs(scrollY - ultimaRolagem) * 0.6);
        ultimaRolagem = scrollY;
      },
      { passive: true, signal },
    );
    observar([carrossel], (e) => {
      visivel = e.isIntersecting;
      if (visivel && !ciclo) {
        medir();
        instante = performance.now();
        ciclo = requestAnimationFrame(girar);
      }
    });

    // carrega as fotos da fila um pouco antes de ela aparecer
    observar(
      [carrossel],
      (e, o) => {
        if (!e.isIntersecting) return;
        fila.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        o.disconnect();
      },
      { rootMargin: "1200px 0px" },
    );

    const janela = fila.parentElement as HTMLElement;
    let momento = 0;
    janela.addEventListener(
      "pointerdown",
      (e) => {
        dedo = e.clientX;
        momento = e.timeStamp;
        impulso = 0;
        janela.setPointerCapture(e.pointerId);
      },
      { signal },
    );
    janela.addEventListener(
      "pointermove",
      (e) => {
        if (dedo === null) return;
        const andou = dedo - e.clientX;
        mover(andou);
        impulso = Math.max(-1800, Math.min(1800, (andou / Math.max(e.timeStamp - momento, 8)) * 1000));
        dedo = e.clientX;
        momento = e.timeStamp;
      },
      { signal },
    );
    const soltar = () => {
      dedo = null;
    };
    janela.addEventListener("pointerup", soltar, { signal });
    janela.addEventListener("pointercancel", soltar, { signal });
    janela.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "ArrowRight") impulso = 900;
        else if (e.key === "ArrowLeft") impulso = -900;
        else return;
        e.preventDefault();
      },
      { signal },
    );
    botao?.addEventListener(
      "click",
      () => {
        pausado = !pausado;
        impulso = 0;
        mostrarPausa();
      },
      { signal },
    );
    signal.addEventListener("abort", () => {
      cancelAnimationFrame(ciclo);
      copias.forEach((copia) => copia.remove());
      fila.style.transform = "";
    });
  }

  // Menu do celular
  const menu = um<HTMLDialogElement>("[data-menu]");
  const abrir = um("[data-abrir-menu]");
  abrir?.addEventListener(
    "click",
    () => {
      menu?.showModal();
      document.documentElement.style.overflow = "hidden";
    },
    { signal },
  );
  menu?.addEventListener(
    "close",
    () => {
      document.documentElement.style.overflow = "";
    },
    { signal },
  );
  menu?.addEventListener(
    "click",
    (e) => {
      const clicado = (e.target as Element).closest("a, button");
      if (!clicado) return;
      const destino = clicado.getAttribute("href");
      menu.close();
      // O navegador ignora a âncora enquanto a página está travada pelo menu
      if (destino?.startsWith("#")) {
        e.preventDefault();
        document.documentElement.style.overflow = "";
        um(destino)?.scrollIntoView();
      }
    },
    { signal },
  );
  matchMedia("(min-width: 1024px)").addEventListener("change", () => menu?.close(), { signal });

  return () => {
    fim.abort();
    cancelAnimationFrame(quadro);
    observadores.forEach((o) => o.disconnect());
    trilhas.forEach((t) => t.destino.style.removeProperty(t.variavel));
  };
}
