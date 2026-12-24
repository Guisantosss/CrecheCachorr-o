/**
 * AVALIAÇÕES
 * Trechos de avaliações publicadas no perfil do Google, conferidos em
 * 24/12/2026. São cortes do texto original, só com a pontuação e a
 * concordância ajustadas. Não entra aqui nada que não esteja lá.
 *
 * `autor` e `data` são opcionais: vazios, a página não os exibe.
 */

export type Depoimento = {
  id: string;
  /** Trecho publicado no Google. */
  texto: string;
  /** Nome de quem avaliou. */
  autor?: string;
  /** Data como o Google mostra ("há 3 meses"). */
  data?: string;
};

export const DEPOIMENTOS: Depoimento[] = [
  { id: "cansada", texto: "Ela sempre volta feliz e cansada de tantas brincadeiras." },
  {
    id: "ambiente",
    texto: "Ótimo ambiente, profissionais super competentes e amorosos com os pets.",
  },
  {
    id: "amiguinhos",
    texto: "Tem muito carinho, cuidado, brincadeiras e um monte de amiguinhos…",
  },
];

/** Aparece em destaque na seção da Dra. Nathalie. */
export const DEPOIMENTO_NATHALIE =
  "A dona Nathalie, além de médica veterinária, põe muito amor no que faz.";
