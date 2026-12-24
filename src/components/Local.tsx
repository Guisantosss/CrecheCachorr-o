import { Janela, Moldura } from "@/components/ui";
import type { ChaveFoto } from "@/content/midia";

/** `folga`: quanto cada coluna se desloca com a rolagem no computador, em rem. */
const FOTOS: { espaco: ChaveFoto; folga: number }[] = [
  { espaco: "localPatio", folga: 3 },
  { espaco: "localBrinquedos", folga: 13 },
  { espaco: "localMural", folga: 7 },
];

/** Tudo daqui está em vídeos e posts de @creche_do_cachorrao. */
const FATOS = [
  { titulo: "Grama natural", texto: "Pátio arborizado, com sombra e terra de verdade." },
  { titulo: "Dentro e fora", texto: "Ambiente interno e externo, para dia de sol e dia de chuva." },
  { titulo: "Cada um com a sua turma", texto: "Os espaços são separados por temperamento." },
  { titulo: "Zero gaiolas", texto: "Eles ficam soltos, com supervisão veterinária." },
];

/** O lugar: fotos em colunas que andam em velocidades diferentes, e os fatos. */
export function Local() {
  return (
    <section id="local" aria-labelledby="titulo-local" className="overflow-x-clip bg-nevoa py-20 lg:py-32">
      <Moldura>
        <h2 id="titulo-local" data-revelar="" className="max-w-[12em] text-[clamp(2.6rem,7vw,6rem)]">
          Mais de 500 m² para ser cachorro.
        </h2>
        <div data-rolagem="passagem" className="mt-12 grid grid-cols-2 gap-4 lg:mt-24 lg:grid-cols-3 lg:gap-6">
          {FOTOS.map(({ espaco, folga }, i) => (
            <div
              key={espaco}
              style={{ "--folga": `${folga}rem` } as React.CSSProperties}
              className={i ? "coluna" : "coluna col-span-2 lg:col-span-1"}
            >
              <Janela espaco={espaco} sizes="(max-width: 1024px) 92vw, 34vw" className="aspect-[3/4]" />
            </div>
          ))}
        </div>
        <dl className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {FATOS.map((f, i) => (
            <div key={f.titulo} data-revelar="" style={{ "--atraso": `${i * 90}ms` } as React.CSSProperties}>
              <dt className="font-display text-xl font-semibold tracking-[-0.02em]">{f.titulo}</dt>
              <dd className="mt-2 text-tinta-2">{f.texto}</dd>
            </div>
          ))}
        </dl>
      </Moldura>
    </section>
  );
}
