import { Botao, Janela, Moldura, PerfilInstagram } from "@/components/ui";
import { DEPOIMENTO_NATHALIE } from "@/content/depoimentos";
import { EMPRESA, MENSAGENS, linkWhatsapp } from "@/content/empresa";

const ATENDE = ["Consultas", "Vacinas", "Exames", "Cirurgias"];

/** A médica veterinária à frente da casa: quem é, a vacinação e o jeito com os cães. */
export function Nathalie() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="fundo-mata bg-mata py-20 text-branco lg:py-32">
      <Moldura>
        <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-20">
          <Janela espaco="nathalie" sizes="(max-width: 1024px) 100vw, 45vw" className="aspect-[4/5]" />

          <div data-revelar="">
            <h2 id="titulo-sobre" className="text-[clamp(2.6rem,5.2vw,4.7rem)]">
              Quem cuida daqui é médica veterinária.
            </h2>
            <p className="font-display mt-8 text-2xl font-semibold tracking-[-0.03em] lg:text-3xl">{EMPRESA.responsavel}</p>
            <p className="mt-1 text-lg text-broto">
              {EMPRESA.cargoResponsavel}, CRMV {EMPRESA.crmv}
            </p>
            <p className="mt-5 max-w-[32rem] text-lg text-branco/80">
              Ela atende cães no consultório e é a responsável pela creche e pelo hotel. Se
              algo mudar no seu cão durante o dia, já tem uma veterinária na casa.
            </p>
            <ul className="mt-7 grid max-w-[32rem] grid-cols-2 border-t border-branco/20">
              {ATENDE.map((item) => (
                <li key={item} className="font-display border-b border-branco/20 py-3.5 text-xl font-medium">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Botao href={linkWhatsapp(MENSAGENS.clinica)} tom="claro" whatsapp>
                Agendar atendimento
              </Botao>
              <PerfilInstagram href={EMPRESA.redes.instagramNathalie} />
            </div>
          </div>
        </div>

        <div
          id="vacinas"
          className="mt-20 grid overflow-hidden rounded-[2rem] bg-broto text-mata lg:mt-32 lg:grid-cols-[6fr_5fr]"
        >
          <div data-revelar="" className="flex flex-col items-start justify-center p-8 sm:p-12 lg:p-16">
            <h3 className="text-[clamp(2.4rem,4.6vw,4rem)]">Vacinação é com ela.</h3>
            <p className="mt-5 max-w-[28rem] text-lg">
              Do filhote ao cão adulto. Mande uma foto da carteirinha pelo WhatsApp e veja com a
              Dra. Nathalie o que está em dia e o que falta.
            </p>
            <Botao href={linkWhatsapp(MENSAGENS.vacina)} whatsapp className="mt-8">
              Agendar vacina
            </Botao>
          </div>
          <Janela
            espaco="nathalieVacina"
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="janela-reta aspect-square lg:aspect-auto lg:min-h-[34rem]"
          />
        </div>

        <h3 data-revelar="" className="mt-20 max-w-[13em] text-[clamp(2.2rem,4.6vw,4rem)] lg:mt-32">
          E o carinho aparece em cada foto.
        </h3>
        <div data-rolagem="passagem" className="mt-10 grid grid-cols-2 gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          <div className="col-span-2">
            <Janela espaco="nathalieCarinho" sizes="(max-width: 1024px) 100vw, 45vw" className="aspect-[4/3] lg:aspect-auto lg:h-full" />
          </div>
          <Janela espaco="nathalieConsultorio" sizes="(max-width: 1024px) 50vw, 24vw" className="aspect-[3/4]" />
          <Janela espaco="nathalieJaleco" sizes="(max-width: 1024px) 50vw, 24vw" className="aspect-[3/4]" />
        </div>

        <figure data-revelar="" className="mt-12 lg:mt-16">
          <blockquote className="font-display max-w-[24em] text-2xl leading-snug font-medium tracking-[-0.02em] lg:text-[2.1rem]">
            “{DEPOIMENTO_NATHALIE}”
          </blockquote>
          <figcaption className="mt-4 text-broto">De uma avaliação no Google</figcaption>
        </figure>
      </Moldura>
    </section>
  );
}
