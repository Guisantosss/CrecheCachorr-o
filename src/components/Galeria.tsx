import { Pause, Play } from "lucide-react";
import { Foto, Moldura, PerfilInstagram } from "@/components/ui";
import { EMPRESA } from "@/content/empresa";
import type { ChaveFoto } from "@/content/midia";

/** Alterna festa e dia comum. */
const TURMA: ChaveFoto[] = [
  "turmaPikachu",
  "turmaGoldens",
  "turmaFada",
  "turmaGirassol",
  "turmaCarnaval",
  "turmaBanco",
  "turmaAbobora",
  "turmaNatal",
  "turmaAranha",
  "patioGalho",
  "turmaDiabinho",
  "turmaSalsicha",
  "turmaBorboletas",
];

/**
 * A turma, em um carrossel que passa sozinho. Rolar a página dá um empurrão;
 * dá para arrastar com o dedo ou o mouse e pausar no botão. A lógica está em
 * movimento.ts; sem JavaScript, a fila vira uma lista que desliza de lado.
 */
export function Galeria() {
  return (
    <section id="turma" aria-labelledby="titulo-turma" data-carrossel className="turma fundo-mata bg-folha text-branco">
      <Moldura className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="titulo-turma" className="max-w-[13em] text-[clamp(2.4rem,4.6vw,4rem)]">
          Aqui, cão pode ser cão. E, em dia de festa, até Pikachu.
        </h2>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <PerfilInstagram href={EMPRESA.redes.instagram} />
          <button
            type="button"
            data-pausar
            aria-label="Pausar o carrossel"
            className="pausar size-13 shrink-0 cursor-pointer place-items-center rounded-full bg-broto text-mata transition-colors duration-300 hover:bg-branco"
          >
            <Pause aria-hidden="true" className="quando-anda size-5 fill-current" />
            <Play aria-hidden="true" className="quando-para size-5 fill-current" />
          </button>
        </div>
      </Moldura>
      <div className="turma-janela" tabIndex={0} role="group" aria-label="Fotos da turma">
        <ul data-fila className="turma-fila">
          {TURMA.map((espaco) => (
            <li key={espaco} className="turma-foto">
              <Foto espaco={espaco} sizes="(max-width: 1024px) 70vw, 28vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
