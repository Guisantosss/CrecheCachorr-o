import { Janela, Moldura } from "@/components/ui";

const TEXTO =
  "Quem convive com o seu cão percebe cedo quando algo muda. Por isso, aqui, o consultório, a creche e o hotel ficam na mesma casa.";

const PALAVRAS = TEXTO.split(" ");

/** O argumento da empresa inteira, aceso palavra por palavra com a rolagem, ao lado de quem o sustenta. */
export function Frase() {
  return (
    <section aria-label="Por que tudo na mesma casa" className="bg-nevoa py-20 lg:py-32">
      <Moldura className="grid items-center gap-12 md:grid-cols-[7fr_5fr] lg:gap-20">
        <p
          data-rolagem="leitura"
          style={{ "--n": PALAVRAS.length } as React.CSSProperties}
          className="font-display text-[clamp(1.9rem,3.9vw,3.4rem)] leading-[1.14] font-semibold tracking-[-0.03em]"
        >
          {PALAVRAS.map((palavra, i) => (
            <span key={i} className="palavra" style={{ "--i": i } as React.CSSProperties}>
              {palavra}{" "}
            </span>
          ))}
        </p>
        <Janela espaco="nathalieAmigos" sizes="(max-width: 767px) 100vw, 40vw" className="aspect-square" />
      </Moldura>
    </section>
  );
}
