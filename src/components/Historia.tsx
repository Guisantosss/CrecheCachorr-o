import Image from "next/image";
import { Moldura } from "@/components/ui";

/**
 * De onde vem o nome. Resumo do post fixado "Qual é a minha história?",
 * de 31 de março de 2021, em @creche_do_cachorrao. A frase final é dela.
 *
 * A seção fica presa na tela enquanto a história passa em três momentos, ao
 * lado do desenho da logo, que cresce. No último, o fundo escurece.
 * Sem animação, os três aparecem em sequência, como texto comum.
 */
export function Historia() {
  return (
    <section id="historia" aria-labelledby="titulo-historia" data-rolagem="presa" className="historia">
      <div className="historia-palco">
        <Moldura className="historia-cenas">
          <h2
            id="titulo-historia"
            className="cena max-w-[9em] text-[clamp(2.7rem,5.6vw,5.2rem)] deitado:text-[2.4rem]"
            style={{ "--de": -1, "--ate": 0.28 } as React.CSSProperties}
          >
            O Cachorrão do nome é o pai dela.
          </h2>
          <div
            className="cena font-display space-y-[0.9em] text-[clamp(1.3rem,2.2vw,1.95rem)] deitado:text-base leading-[1.28] font-medium tracking-[-0.02em]"
            style={{ "--de": 0.34, "--ate": 0.64 } as React.CSSProperties}
          >
            <p>
              Era assim, com carinho, que ele se chamava para a filha. Amava os animais e sempre
              apoiou os planos da Nathalie.
            </p>
            <p>
              Quando ele partiu, foi na antiga lan house que ele tinha montado que ela enxergou a
              creche. E fez ao pai uma promessa: ser veterinária.
            </p>
          </div>
          <p
            className="cena historia-promessa font-display text-[clamp(2.8rem,6vw,5.6rem)] leading-[1.04] font-semibold tracking-[-0.035em]"
            style={{ "--de": 0.72, "--ate": 2 } as React.CSSProperties}
          >
            “Serei o teu orgulho.”
          </p>
          <Image
            src="/img/logo-familia.png"
            alt="Desenho da logo: um homem grisalho sorrindo, com cães e gatos no colo e ao redor"
            width={960}
            height={855}
            sizes="(max-width: 1024px) 80vw, 45vw"
            className="historia-desenho"
          />
        </Moldura>
      </div>
    </section>
  );
}
