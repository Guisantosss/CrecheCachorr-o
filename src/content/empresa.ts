/**
 * Fonte única de verdade sobre a empresa.
 * Todo dado de contato, endereço, horário e avaliação sai daqui.
 *
 * PROCEDÊNCIA DE CADA DADO (não adicione nada sem origem):
 * - endereço, telefone, serviços ......... cadastro da empresa
 * - nota 4,7 e 130 avaliações ............ perfil no Google (24/12/2026)
 * - coordenadas .......................... redirecionamento do link do Google Maps
 * - horário .............................. perfil no Google (24/12/2026)
 * - cuidador em casa ..................... peça de campanha fornecida pela empresa
 * - CRMV, sobrenome e Instagrams .......... perfis @tatabborges.vet e @creche_do_cachorrao
 * - consultas, vacinas, exames, cirurgias . porta da clínica, em foto do Instagram
 * - mais de 500 m² e grama natural ........ post fixado "Por que escolher a creche"
 */

export const EMPRESA = {
  nome: "Creche do Cachorrão",
  responsavel: "Dra. Nathalie Borges",
  cargoResponsavel: "Médica veterinária",
  crmv: "23659",

  /** Aparecem na página de privacidade quando preenchidos. Copie do cartão do CNPJ. */
  juridico: { razaoSocial: "", cnpj: "" },

  /** Quem guarda o site no ar, citado na página de privacidade. A Cloudflare define CF_PAGES ao montar. */
  hospedagem: process.env.CF_PAGES
    ? { nome: "Cloudflare Pages", politica: "https://www.cloudflare.com/pt-br/privacypolicy/" }
    : {
        nome: "GitHub Pages",
        politica: "https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement",
      },

  endereco: {
    logradouro: "R. Primavera, 887",
    bairro: "Rio Branco",
    cidade: "Canoas",
    uf: "RS",
    cep: "92200-300",
    curto: "R. Primavera, 887, Rio Branco, Canoas/RS",
  },

  /** Obtidas do redirecionamento do link oficial do Google Maps da empresa. */
  coordenadas: { latitude: -29.9625753, longitude: -51.1856854 },

  telefone: {
    exibicao: "(51) 99236-3108",
    e164: "+5551992363108",
    whatsapp: "5551992363108",
  },

  /** Igual ao do perfil no Google. Se mudar, mude nos dois. */
  horario: [
    {
      texto: "Segunda a sexta, 7h30 às 19h",
      dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      abre: "07:30",
      fecha: "19:00",
    },
    { texto: "Sábado, 9h às 17h", dias: ["Saturday"], abre: "09:00", fecha: "17:00" },
  ],

  avaliacao: {
    nota: 4.7,
    notaExibicao: "4,7",
    total: 130,
  },

  redes: {
    instagram: "https://www.instagram.com/creche_do_cachorrao/",
    instagramNathalie: "https://www.instagram.com/tatabborges.vet/",
  },

  links: {
    maps: "https://maps.app.goo.gl/XtpkdKtqZ9p7SeLo6",
    bio: "https://bio.site/nbg3Tj",
  },
} as const;

/** Endereço do site no ar, sem barra no fim. A publicação preenche sozinha (docs/PUBLICAR.md). */
export const URL_SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://guisantosss.github.io/CrecheCachorr-o";

/** Monta o link do WhatsApp com uma mensagem pronta por contexto. */
export function linkWhatsapp(mensagem: string): string {
  return `https://wa.me/${EMPRESA.telefone.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Mensagens de abertura por contexto — a equipe sabe de onde veio o contato. */
export const MENSAGENS = {
  geral: "Oi! Vi o site da Creche do Cachorrão e queria saber mais.",
  convite: "Oi! Quero conhecer a creche para o meu cão.",
  visita: "Oi! Gostaria de levar meu cão para conhecer a Creche do Cachorrão.",
  clinica: "Oi! Queria falar sobre um atendimento veterinário para o meu cão.",
  vacina: "Oi! Queria agendar uma vacina para o meu cão.",
  creche: "Oi! Queria saber mais sobre a creche para cães.",
  hotel: "Oi! Queria saber sobre o hotel para cães.",
  cuidador: "Oi! Queria saber sobre o serviço de cuidador em casa.",
  privacidade: "Oi! Quero falar sobre os meus dados pessoais.",
  duvida: "Oi! Tenho uma dúvida sobre a Creche do Cachorrão.",
} as const;
