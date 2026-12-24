import { Patinha } from "@/components/Marcas";
import { Botao, Moldura } from "@/components/ui";
import { MENSAGENS, linkWhatsapp } from "@/content/empresa";

const PASSOS = [
  { titulo: "Chame no WhatsApp", texto: "Conte a idade, o porte e o jeito do seu cão." },
  { titulo: "Venha conhecer", texto: "Traga ele para ver o pátio e conhecer a equipe." },
  { titulo: "Combine os dias", texto: "Tire as dúvidas e acerte a rotina que funciona para vocês." },
  { titulo: "Deixe ele brincar", texto: "Você segue o seu dia. Ele volta para casa feliz e cansado." },
];

/**
 * Como começar na creche, passo a passo. No computador a tela fica presa e a
 * patinha anda de um passo ao outro com a rolagem; no celular, a linha desce.
 */
export function Passos() {
  return (
    <section id="como-comecar" aria-labelledby="titulo-passos" data-rolagem="presa" className="passos fundo-mata bg-mata text-branco">
      <div className="passos-palco">
        <Moldura>
          <h2 id="titulo-passos" className="max-w-[11em] text-[clamp(2.6rem,min(6vw,9.6svh),5.4rem)]">
            Do primeiro oi ao primeiro dia.
          </h2>
          <ol
            data-rolagem="leitura"
            data-variavel="--q"
            style={{ "--n": PASSOS.length - 1 } as React.CSSProperties}
            className="passos-lista"
          >
            {PASSOS.map((passo, i) => (
              <li key={passo.titulo} className="passo" style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden="true" className="passo-numero font-display">
                  {i + 1}
                </span>
                <div className="passo-texto">
                  <h3 className="text-2xl lg:text-[1.7rem]">{passo.titulo}</h3>
                  <p className="mt-2 max-w-[17rem] text-lg text-branco/80">{passo.texto}</p>
                </div>
              </li>
            ))}
            <li aria-hidden="true" className="passos-patinha">
              <Patinha className="size-10 text-broto" />
            </li>
          </ol>
          <Botao href={linkWhatsapp(MENSAGENS.creche)} tom="claro" whatsapp className="mt-12 lg:mt-[min(4rem,8svh)]">
            Dar o primeiro passo
          </Botao>
        </Moldura>
      </div>
    </section>
  );
}
