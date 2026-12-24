import { Estrelas, LinkTexto, Moldura } from "@/components/ui";
import { DEPOIMENTOS } from "@/content/depoimentos";
import { EMPRESA } from "@/content/empresa";

export function Avaliacoes() {
  const { nota, notaExibicao, total } = EMPRESA.avaliacao;

  return (
    <section id="avaliacoes" aria-labelledby="titulo-avaliacoes" className="bg-mel py-20 lg:py-32">
      <Moldura className="grid gap-12 md:grid-cols-[2fr_3fr] md:items-center lg:gap-20">
        <div>
          <p
            aria-hidden="true"
            data-contar={nota}
            data-casas="1"
            className="font-display text-[clamp(7rem,15vw,12rem)] leading-[0.8] font-semibold tracking-[-0.06em] text-folha tabular-nums"
          >
            {notaExibicao}
          </p>
          <Estrelas nota={nota} vazia="fill-tinta/20" className="mt-8 text-2xl" />
          <h2 id="titulo-avaliacoes" className="mt-4 text-2xl leading-tight">
            <span className="sr-only">Nota {notaExibicao} de 5 </span>em {total} avaliações no Google
          </h2>
          <LinkTexto href={EMPRESA.links.maps} className="mt-3 text-folha">
            Ler no Google
          </LinkTexto>
        </div>

        <ul className="grid gap-4">
          {DEPOIMENTOS.map((d) => (
            <li key={d.id} data-revelar="" className="rounded-[1.75rem] bg-branco p-7 lg:px-10 lg:py-9">
              <figure>
                <blockquote className="font-display max-w-[26em] text-2xl leading-snug font-medium tracking-[-0.02em] lg:text-[1.9rem]">
                  “{d.texto}”
                </blockquote>
                {d.autor && (
                  <figcaption className="mt-4 text-tinta-2">
                    {d.autor}
                    {d.data && `, ${d.data}`}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </Moldura>
    </section>
  );
}
