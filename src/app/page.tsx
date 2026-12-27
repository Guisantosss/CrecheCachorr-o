import { Avaliacoes } from "@/components/Avaliacoes";
import { Cabecalho } from "@/components/Cabecalho";
import { Convite } from "@/components/Convite";
import { Contato } from "@/components/Contato";
import { Frase } from "@/components/Frase";
import { Galeria } from "@/components/Galeria";
import { Hero } from "@/components/Hero";
import { Historia } from "@/components/Historia";
import { Local } from "@/components/Local";
import { Movimento } from "@/components/Movimento";
import { Nathalie } from "@/components/Nathalie";
import { Passos } from "@/components/Passos";
import { Rodape, WhatsappFlutuante } from "@/components/Rodape";
import { Servicos } from "@/components/Servicos";
import { EMPRESA, URL_SITE } from "@/content/empresa";
import { CUIDADOR, SERVICOS } from "@/content/servicos";

/**
 * Dados estruturados do negócio local.
 * Tudo vem de /content/empresa.ts: corrija lá que aqui acompanha.
 */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "VeterinaryCare"],
  "@id": `${URL_SITE}/#creche-do-cachorrao`,
  name: EMPRESA.nome,
  taxID: EMPRESA.juridico.cnpj,
  description:
    "Consultório veterinário, creche e hotel para cães em Canoas/RS, sob responsabilidade da médica veterinária Dra. Nathalie Borges.",
  url: `${URL_SITE}/`,
  image: `${URL_SITE}/opengraph-image.jpg`,
  telephone: EMPRESA.telefone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: EMPRESA.endereco.logradouro,
    addressLocality: EMPRESA.endereco.cidade,
    addressRegion: EMPRESA.endereco.uf,
    postalCode: EMPRESA.endereco.cep,
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: EMPRESA.coordenadas.latitude,
    longitude: EMPRESA.coordenadas.longitude,
  },
  openingHoursSpecification: EMPRESA.horario.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.dias,
    opens: h.abre,
    closes: h.fecha,
  })),
  areaServed: { "@type": "City", name: "Canoas" },
  sameAs: [EMPRESA.redes.instagram, EMPRESA.links.maps, EMPRESA.links.bio],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: [...SERVICOS, CUIDADOR].map((servico) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: servico.nome, description: servico.descricao },
    })),
  },
};

export default function Pagina() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }}
      />

      <Cabecalho />
      <main>
        <Hero />
        <Frase />
        <Nathalie />
        <Servicos />
        <Local />
        <Galeria />
        <Convite />
        <Passos />
        <Historia />
        <Avaliacoes />
        <Contato />
      </main>
      <Rodape />
      <WhatsappFlutuante />
      <Movimento />
    </>
  );
}
