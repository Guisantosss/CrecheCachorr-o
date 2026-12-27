import Image from "next/image";
import { Botao, Estrelas, LinkTexto, Moldura } from "@/components/ui";
import { EMPRESA, MENSAGENS, linkWhatsapp } from "@/content/empresa";
import { MIDIA } from "@/content/midia";

const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as React.CSSProperties;

/**
 * Banner do topo, de ponta a ponta. No computador o texto fica no gramado,
 * à esquerda; no celular, embaixo, com o abraço à vista. Ao rolar, a foto
 * se aproxima, o texto fica para trás e o banner se recolhe em um cartão.
 */
export function Hero() {
  const { nota, notaExibicao, total } = EMPRESA.avaliacao;

  return (
    <section
      id="inicio"
      data-rolagem="saida"
      className="banner fundo-mata relative flex min-h-[45rem] items-end overflow-hidden bg-mata text-branco curto:min-h-[38rem] deitado:min-h-svh lg:min-h-[clamp(38rem,45vw,47rem)] lg:items-center"
    >
      <div className="banner-foto absolute inset-0">
        <div className="assentar-foto absolute inset-0">
          <Image
            src={MIDIA.principal.src}
            alt={MIDIA.principal.alt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 1320px, 100vw"
            className="object-cover object-[80%_35%] deitado:object-[100%_12%] lg:object-[100%_12%]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="veu absolute inset-0" />

      <Moldura className="banner-texto relative pt-40 pb-7 deitado:pt-24 deitado:pb-3 lg:pt-40 lg:pb-10">
        <h1 className="text-[clamp(2.4rem,12vw,3.6rem)] deitado:text-[2.7rem] lg:text-[clamp(3.4rem,5.2vw,5.4rem)] whitespace-nowrap">
          <span className="linha">
            <span style={atraso(350)}>Seu cão</span>
          </span>
          <span className="linha">
            <span style={atraso(470)}>em boas mãos.</span>
          </span>
        </h1>

        <p className="surgir mt-4 max-w-[25rem] deitado:mt-2 deitado:text-base text-lg text-branco/90 lg:mt-6 lg:text-xl" style={atraso(720)}>
          Creche, hotel e consultório veterinário em Canoas, com uma médica veterinária à frente: a Dra. Nathalie Borges.
        </p>

        <div className="surgir mt-6 flex deitado:mt-3 flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-7 lg:mt-8" style={atraso(840)}>
          <Botao href={linkWhatsapp(MENSAGENS.geral)} tom="claro" whatsapp>
            Falar no WhatsApp
          </Botao>
          <LinkTexto href="#consultorio">Ver os serviços</LinkTexto>
        </div>

        <a
          href={EMPRESA.links.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="surgir mt-3 inline-flex deitado:mt-1 min-h-11 items-center gap-3 text-[0.95rem] text-branco/90 lg:mt-6"
          style={atraso(960)}
        >
          <Estrelas nota={nota} vazia="fill-branco/35" />
          <span>
            <strong className="font-semibold text-branco">{notaExibicao}</strong> no Google, em {total} avaliações
          </span>
        </a>
      </Moldura>
    </section>
  );
}
