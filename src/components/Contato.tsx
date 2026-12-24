import Image from "next/image";
import { MapPin } from "lucide-react";
import { Botao, LinkTexto, Moldura, PerfilInstagram } from "@/components/ui";
import { EMPRESA, MENSAGENS, linkWhatsapp } from "@/content/empresa";

export function Contato() {
  const { endereco, telefone, horario, links } = EMPRESA;

  return (
    <section id="contato" aria-labelledby="titulo-contato" className="bg-nevoa py-20 lg:py-32">
      <Moldura>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div data-revelar="">
            <h2 id="titulo-contato" className="text-[clamp(2.7rem,6vw,5rem)]">
              Venha com ele conhecer a casa.
            </h2>
            <p className="mt-6 max-w-[28rem] text-lg text-tinta-2">
              Mande uma mensagem contando como é o seu cão. A equipe combina com você o melhor
              horário para a visita.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Botao href={linkWhatsapp(MENSAGENS.visita)} whatsapp>
                Marcar uma visita
              </Botao>
              <PerfilInstagram href={EMPRESA.redes.instagram} className="text-folha" />
            </div>

            <dl className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              <div>
                <dt className="font-semibold">Endereço</dt>
                <dd className="mt-1 text-tinta-2">
                  {endereco.logradouro}
                  <br />
                  {endereco.bairro}, {endereco.cidade}/{endereco.uf}
                </dd>
                <dd>
                  <LinkTexto href={links.maps} className="text-folha">
                    Como chegar
                  </LinkTexto>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Horário</dt>
                {horario.map((h) => (
                  <dd key={h.texto} className="text-tinta-2 first-of-type:mt-1">
                    {h.texto}
                  </dd>
                ))}
                <dd>
                  <LinkTexto href={`tel:${telefone.e164}`} className="text-folha">
                    {telefone.exibicao}
                  </LinkTexto>
                </dd>
              </div>
            </dl>
          </div>

          <figure data-revelar="" className="self-stretch">
            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mapa group relative block h-full min-h-[26rem] overflow-hidden rounded-[2rem] bg-linha"
            >
              <Image src="/img/mapa.jpg" alt="" fill sizes="(max-width: 1024px) 150vw, 70vw" className="mapa-foto object-cover" />
              <span aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                <MapPin className="size-16 fill-folha stroke-branco stroke-[1.2] drop-shadow-lg" />
              </span>
              <span className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-3xl bg-branco px-6 py-4">
                <span>
                  <strong className="font-semibold">{endereco.logradouro}</strong>
                  <br />
                  <span className="text-tinta-2">
                    {endereco.bairro}, {endereco.cidade}
                  </span>
                </span>
                <span className="font-semibold text-folha underline decoration-folha/30 underline-offset-[6px] group-hover:decoration-folha">
                  Abrir no Google Maps
                </span>
              </span>
            </a>
            <figcaption className="mt-2 text-right text-xs text-tinta-2">
              Mapa ©{" "}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
                colaboradores do OpenStreetMap
              </a>
            </figcaption>
          </figure>
        </div>
      </Moldura>
    </section>
  );
}
