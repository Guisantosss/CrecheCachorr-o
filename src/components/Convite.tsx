import { Botao, Janela } from "@/components/ui";
import { MENSAGENS, linkWhatsapp } from "@/content/empresa";

/** A chamada para a creche: texto de um lado, a turma do outro, de ponta a ponta. */
export function Convite() {
  return (
    <section aria-labelledby="titulo-convite" className="grid overflow-hidden bg-mel md:grid-cols-2">
      <div
        data-revelar=""
        className="flex flex-col items-start justify-center px-6 py-20 sm:px-10 lg:py-32 lg:pr-16 lg:pl-[max(2.5rem,calc(100%-36.5rem))]"
      >
        <h2 id="titulo-convite" className="text-[clamp(3rem,6.2vw,6rem)]">
          Seu cão passa o dia sozinho?
        </h2>
        <p className="mt-6 max-w-[25rem] text-xl lg:text-2xl lg:leading-snug">
          Traga ele para a creche. Aqui tem pátio, turma e uma veterinária por perto.
        </p>
        <Botao href={linkWhatsapp(MENSAGENS.convite)} whatsapp className="mt-9 min-h-15 min-[375px]:text-lg md:px-6 lg:px-9">
          Quero conhecer a creche
        </Botao>
      </div>
      <Janela espaco="convite" sizes="(max-width: 767px) 100vw, 50vw" className="janela-reta aspect-[9/10] md:aspect-auto lg:min-h-[46rem]" />
    </section>
  );
}
