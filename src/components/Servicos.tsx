import { Botao, Foto, Janela, Moldura } from "@/components/ui";
import { linkWhatsapp } from "@/content/empresa";
import { CUIDADOR, SERVICOS } from "@/content/servicos";

/**
 * No computador, o quadro fica parado e a foto do próximo serviço sobe por
 * cima da anterior na mesma velocidade da rolagem: cada texto que chega traz a
 * sua foto, e a cor de fundo muda junto. No celular, ou com as
 * animações desligadas, cada serviço tem a própria foto ao lado do texto.
 */
export function Servicos() {
  return (
    <section id="servicos" aria-label="Serviços" data-palco className="servicos pt-20 lg:pt-0">
      <Moldura className="servicos-grade">
        <div aria-hidden="true" className="servicos-quadros">
          <div className="sticky top-0 flex h-svh items-center pt-16">
            <div className="relative aspect-[5/6] max-h-[calc(100svh-9rem)] w-full overflow-hidden rounded-[2rem] bg-nevoa">
              {SERVICOS.map((s, i) => (
                <div
                  key={s.id}
                  className="quadro absolute inset-0"
                  style={
                    {
                      "--chega": i ? `var(--${s.id}, 0)` : 1,
                      "--sai": SERVICOS[i + 1] ? `var(--${SERVICOS[i + 1].id}, 0)` : 0,
                    } as React.CSSProperties
                  }
                >
                  <div className="quadro-foto absolute inset-0">
                    <Foto espaco={s.id} sizes="45vw" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="servicos-lista">
          {SERVICOS.map((s) => (
            <article
              key={s.id}
              id={s.id}
              data-rolagem="entrada"
              data-variavel={`--${s.id}`}
              data-destino="[data-palco]"
              className="servico"
            >
              <Janela espaco={s.id} sizes="(max-width: 767px) 100vw, 45vw" className="servico-foto aspect-square" />

              <div data-rolagem="passagem" className="foco">
                <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">{s.nome}</h2>
                <p className="font-display mt-5 max-w-[22em] text-xl leading-snug font-medium tracking-[-0.015em] text-folha lg:text-2xl">
                  {s.promessa}
                </p>
                <p className="mt-4 max-w-[29rem] text-lg text-tinta-2">{s.descricao}</p>
                <div className="mt-8">
                  <Botao href={linkWhatsapp(s.mensagem)} whatsapp>
                    {s.cta}
                  </Botao>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Moldura>

      <Moldura className="pt-20 pb-20 lg:pt-6 lg:pb-32">
        <div className="fundo-mata grid overflow-hidden rounded-[2rem] bg-folha text-branco md:grid-cols-[7fr_4fr]">
          <div data-revelar="" className="flex flex-col items-start justify-center p-6 min-[375px]:p-8 lg:p-14">
            <h2 className="text-3xl lg:text-[2.6rem]">{CUIDADOR.titulo}</h2>
            <p className="mt-4 max-w-[34rem] text-lg text-branco/90">{CUIDADOR.descricao}</p>
            <Botao href={linkWhatsapp(CUIDADOR.mensagem)} tom="claro" whatsapp className="mt-7">
              {CUIDADOR.cta}
            </Botao>
          </div>
          {/* sem deslizar: as orelhas vão até a borda da foto */}
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[24rem] lg:min-h-[31rem]">
            <Foto espaco="patioOrelhudo" sizes="(max-width: 767px) 100vw, 35vw" className="object-top" />
          </div>
        </div>
      </Moldura>
    </section>
  );
}
