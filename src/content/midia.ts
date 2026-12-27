/**
 * REGISTRO DE FOTOS
 * Só fotos da casa. Para trocar uma: salve em /imagens/, mude o nome no `src`
 * e reescreva o `alt` descrevendo a cena. O `/img/` do `src` é a pasta gerada.
 *
 * PROCEDÊNCIA
 * - principal: peça de campanha da empresa, ampliada para a esquerda e retocada.
 * - as demais: enviadas para o projeto ou publicadas em @creche_do_cachorrao e
 *   @tatabborges.vet.
 */
export const MIDIA = {
  principal: {
    src: "/img/hero-banner.jpg",
    alt: "Homem de cabelo grisalho sorrindo, agachado no gramado, abraçado a um golden e cercado por outros cães",
  },
  consultorio: {
    src: "/img/nathalie-filhotes.jpg",
    alt: "Dra. Nathalie, de luvas, segura dois filhotes recém-nascidos junto ao rosto",
  },
  creche: {
    src: "/img/turma-corgi.jpg",
    alt: "Corgi de boca aberta olhando para cima, com um cão caramelo atrás",
  },
  hotel: {
    src: "/img/hotel-golden.jpg",
    alt: "Golden de olhos fechados e boca aberta, tomando sol entre as folhas",
  },
  nathalie: {
    src: "/img/nathalie-porta.jpg",
    alt: "Dra. Nathalie Borges sorrindo na frente do consultório, com o nome dela e os serviços escritos na porta",
  },
  nathalieAmigos: {
    src: "/img/nathalie-amigos.jpg",
    alt: "Dra. Nathalie entre dois cães, embaixo da logo da creche na parede",
  },
  nathalieCarinho: {
    src: "/img/nathalie-carinho.jpg",
    alt: "Dra. Nathalie sorrindo para um cãozinho, com um cão cinza de peitoral rosa no colo",
  },
  nathalieVacina: {
    src: "/img/nathalie-vacinacao.jpg",
    alt: "Dra. Nathalie de jaleco, luvas e estetoscópio, com um cãozinho preto no colo, ao lado da mesa de exame",
  },
  nathalieConsultorio: {
    src: "/img/nathalie-consultorio.jpg",
    alt: "Dra. Nathalie Borges de jaleco e estetoscópio, com um spitz branco no colo, no consultório com os diplomas na parede",
  },
  nathalieGolden: {
    src: "/img/nathalie-golden.jpg",
    alt: "Dra. Nathalie de jaleco, sorrindo agachada atrás de um golden sentado de língua para fora",
  },
  convite: {
    src: "/img/convite-turma.jpg",
    alt: "Golden sorrindo em primeiro plano no gramado do pátio, com outros cães felizes atrás",
  },
  localPatio: {
    src: "/img/local-patio.jpg",
    alt: "Pátio de grama com árvores e muro branco: um cão tricolor olha para a bolinha, outros esperam ao fundo",
  },
  localBrinquedos: {
    src: "/img/local-brinquedos.jpg",
    alt: "Corredor externo com piso verde e brinquedos coloridos, com um golden e outros três cães",
  },
  localMural: {
    src: "/img/local-mural.jpg",
    alt: "Mural pintado com cães sorrindo entre flores roxas",
  },
  patioOrelhudo: {
    src: "/img/patio-orelhudo.jpg",
    alt: "Cão caramelo de orelhas em pé, de boca aberta, na grama",
  },
  patioGalho: {
    src: "/img/patio-galho.jpg",
    alt: "Labrador claro segurando um galho grande com a boca",
  },
  turmaPikachu: {
    src: "/img/turma-pikachu.jpg",
    alt: "Dois beagles fantasiados de Pikachu e de treinador Pokémon",
  },
  turmaAranha: {
    src: "/img/turma-aranha.jpg",
    alt: "Cão preto com fantasia de aranha e a língua de fora",
  },
  turmaAbobora: {
    src: "/img/turma-abobora.jpg",
    alt: "Shih-tzu de abóbora, lambendo o focinho",
  },
  turmaFada: {
    src: "/img/turma-fada.jpg",
    alt: "Husky com vestido e asas verdes de fada",
  },
  turmaDiabinho: {
    src: "/img/turma-diabinho.jpg",
    alt: "Cão tricolor com capa vermelha e chifrinhos",
  },
  turmaCarnaval: {
    src: "/img/turma-carnaval.jpg",
    alt: "Cão caramelo sorrindo, coberto de fitas coloridas de carnaval",
  },
  turmaSalsicha: {
    src: "/img/turma-salsicha.jpg",
    alt: "Dachshund com auréola de plumas no carnaval",
  },
  turmaBorboletas: {
    src: "/img/turma-borboletas.jpg",
    alt: "Cão claro com colar de flores e tiara de borboletas",
  },
  turmaGoldens: {
    src: "/img/creche-turma.jpg",
    alt: "Golden de bandana amarela lambendo o focinho, com outros cães no pátio",
  },
  turmaNatal: {
    src: "/img/turma-natal.jpg",
    alt: "Cão peludo de gorro de Papai Noel, entre luzes e bolas vermelhas",
  },
  turmaGirassol: {
    src: "/img/turma-girassol.jpg",
    alt: "Cão caramelo com fantasia de girassol",
  },
  turmaBanco: {
    src: "/img/turma-banco.jpg",
    alt: "Dois shih-tzus e um beagle em um banco colorido do pátio",
  },
} satisfies Record<string, { src: string; alt: string }>;

export type ChaveFoto = keyof typeof MIDIA;
