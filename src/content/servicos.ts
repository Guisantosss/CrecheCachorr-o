import { MENSAGENS } from "@/content/empresa";

/**
 * Os três serviços principais, na ordem da página, e o cuidador em casa.
 * Sem preço, procedimento ou prazo: o que não foi informado vai para o WhatsApp.
 */
export type Servico = {
  /** Âncora da seção (#consultorio) e chave da foto em midia.ts. */
  id: "consultorio" | "creche" | "hotel";
  nome: string;
  promessa: string;
  descricao: string;
  cta: string;
  mensagem: string;
};

export const SERVICOS: Servico[] = [
  {
    id: "consultorio",
    nome: "Consultório veterinário",
    promessa: "Saúde acompanhada por quem já conhece o seu cão.",
    descricao:
      "Consultas, vacinas, exames e cirurgias para cães, com a Dra. Nathalie. Você conta o que notou e sai sabendo qual é o próximo passo.",
    cta: "Agendar atendimento",
    mensagem: MENSAGENS.consultorio,
  },
  {
    id: "creche",
    nome: "Creche para cães",
    promessa: "Um dia cheio, em vez de um dia esperando na porta.",
    descricao:
      "Mais de 500 m² de espaço, com grama de verdade para correr, cavar e rolar. Outros cães para brincar e gente por perto. No fim da tarde, ele volta para casa feliz e cansado.",
    cta: "Conhecer a creche",
    mensagem: MENSAGENS.creche,
  },
  {
    id: "hotel",
    nome: "Hotel para cães",
    promessa: "Você viaja. Ele fica em um lugar que já conhece.",
    descricao:
      "A mesma turma, o mesmo pátio e o mesmo cuidado do dia, também na hora de dormir. Conte as datas e a equipe confirma a hospedagem.",
    cta: "Consultar hospedagem",
    mensagem: MENSAGENS.hotel,
  },
];

export const CUIDADOR = {
  nome: "Cuidador em casa",
  titulo: "Ele fica melhor em casa? O cuidador vai até ele.",
  descricao: "Para o cão que se sente mais seguro no próprio canto, com as coisas dele por perto.",
  cta: "Falar sobre o cuidador",
  mensagem: MENSAGENS.cuidador,
};
