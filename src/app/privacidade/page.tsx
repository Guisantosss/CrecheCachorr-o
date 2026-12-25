import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Movimento } from "@/components/Movimento";
import { Rodape } from "@/components/Rodape";
import { Botao, LinkTexto, Moldura } from "@/components/ui";
import { EMPRESA, MENSAGENS, URL_SITE, linkWhatsapp } from "@/content/empresa";

/** Mude a data sempre que o texto mudar. */
const ATUALIZADA_EM = "25 de dezembro de 2026";

const TITULO = "Política de privacidade";
const DESCRICAO = "Como a Creche do Cachorrão cuida dos seus dados neste site e no atendimento pelo WhatsApp.";
const ENDERECO = `${URL_SITE}/privacidade`;
const IMAGEM = `${URL_SITE}/opengraph-image.jpg`;

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: ENDERECO },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: ENDERECO,
    siteName: EMPRESA.nome,
    title: TITULO,
    description: DESCRICAO,
    images: [IMAGEM],
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRICAO, images: [IMAGEM] },
};

function Trecho({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[1.75rem] lg:text-4xl">{titulo}</h2>
      <div className="mt-4 space-y-4 text-lg text-tinta-2 [&_li]:mt-2 [&_strong]:font-semibold [&_strong]:text-tinta [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

/**
 * Informações que a LGPD pede (arts. 9º e 18). Descreve só o que o site faz de verdade:
 * se entrar formulário, contador de visitas ou outro serviço, atualize o texto antes.
 */
export default function Privacidade() {
  const { nome, responsavel, endereco, telefone, juridico, hospedagem } = EMPRESA;

  return (
    <>
      <header className="fundo-mata bg-mata text-branco">
        <Moldura className="pt-6 pb-14 lg:pb-20">
          <Link href="/" prefetch={false} aria-label="Creche do Cachorrão, voltar ao início" className="inline-block">
            <Image src="/img/logo-creche-clara.png" alt="" width={420} height={537} priority sizes="110px" className="h-28 w-auto" />
          </Link>
          <h1 className="mt-10 max-w-[12em] text-[clamp(2.6rem,7vw,5.4rem)]">Seus dados em boas mãos.</h1>
          <p className="mt-6 max-w-[36rem] text-lg text-branco/80">
            {TITULO} do site da {nome}. Atualizada em {ATUALIZADA_EM}.
          </p>
        </Moldura>
      </header>

      <main id="inicio" className="py-16 lg:py-24">
        <Moldura>
          <div className="grid max-w-[44rem] gap-12 lg:gap-14">
            <Trecho titulo="Em resumo">
              <ul>
                <li>O site não tem cadastro, formulário nem pagamento.</li>
                <li>Não usamos cookies, anúncios nem contador de visitas.</li>
                <li>Só recebemos seus dados quando você entra em contato com a gente.</li>
              </ul>
            </Trecho>

            <Trecho titulo="Quem cuida dos seus dados">
              <p>
                {juridico.razaoSocial || nome}
                {juridico.cnpj && `, CNPJ ${juridico.cnpj}`}, em {endereco.curto}, CEP {endereco.cep}. A responsável é a{" "}
                {responsavel}.
              </p>
            </Trecho>

            <Trecho titulo="O que acontece quando você visita o site">
              <p>
                <strong>Hospedagem.</strong> O site fica no {hospedagem.nome}, serviço de uma empresa dos Estados Unidos.
                Ele registra o endereço IP de quem visita, por segurança. Nós não usamos esse registro. Veja a{" "}
                <a
                  href={hospedagem.politica}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-folha underline underline-offset-4"
                >
                  política de privacidade da hospedagem
                </a>
                .
              </p>
              <p>
                <strong>Animações.</strong> Se você usar o botão de desligar ou ligar as animações, a escolha fica
                guardada no seu próprio navegador. Ela não é enviada para ninguém e some quando você limpa os dados do site.
              </p>
              <p>
                <strong>Links.</strong> Os botões do WhatsApp, do Instagram e do Google Maps abrem serviços de outras
                empresas, que seguem as próprias políticas. Nada é enviado a elas antes de você tocar no link.
              </p>
            </Trecho>

            <Trecho titulo="Quando você fala com a gente">
              <p>
                No WhatsApp, no telefone ou no Instagram, recebemos o que você decide contar: seu nome, seu contato, as
                informações do seu cão e, se você mandar, a foto da carteirinha de vacinas.
              </p>
              <p>
                Usamos esses dados para responder, agendar e prestar o atendimento que você pediu. É o que a lei chama de
                execução de contrato e dos passos que vêm antes dele. Não vendemos os seus dados.
              </p>
              <p>
                Eles ficam guardados pelo tempo necessário ao atendimento e ao cumprimento das obrigações legais, como os
                registros veterinários.
              </p>
              <p>Na carteirinha, você pode cobrir o que não for sobre o cão, como o seu endereço.</p>
            </Trecho>

            <Trecho titulo="Fotos">
              <p>
                As fotos do site são da casa e dos cães que passam por aqui. Se você ou o seu cão aparece em alguma e
                prefere que ela saia, é só pedir pelo WhatsApp.
              </p>
            </Trecho>

            <Trecho titulo="Seus direitos">
              <p>Pela Lei Geral de Proteção de Dados (Lei 13.709/2018, art. 18), você pode pedir, sem custo:</p>
              <ul>
                <li>a confirmação de que temos dados seus, e o acesso a eles</li>
                <li>a correção do que estiver errado, incompleto ou desatualizado</li>
                <li>o bloqueio, a anonimização ou a exclusão do que for desnecessário ou estiver fora da lei</li>
                <li>a exclusão do que foi tratado com o seu consentimento, com as exceções da lei</li>
                <li>a portabilidade para outro fornecedor</li>
                <li>a informação de com quem os seus dados foram compartilhados</li>
                <li>a informação sobre poder negar o consentimento, e o que acontece se negar</li>
                <li>a retirada do consentimento, a qualquer momento</li>
              </ul>
              <p>
                Se achar que não resolvemos, você também pode reclamar à Autoridade Nacional de Proteção de Dados, a ANPD.
              </p>
            </Trecho>

            <Trecho titulo="Fale com a gente sobre privacidade">
              <p>Mande uma mensagem dizendo o que precisa. Podemos confirmar que é você antes de responder.</p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2">
                <Botao href={linkWhatsapp(MENSAGENS.privacidade)} whatsapp>
                  Falar sobre meus dados
                </Botao>
                <LinkTexto href={`tel:${telefone.e164}`} className="text-folha">
                  {telefone.exibicao}
                </LinkTexto>
              </div>
            </Trecho>

            <Trecho titulo="Mudanças nesta página">
              <p>Se o site passar a usar os seus dados de outro jeito, este texto muda junto, com a nova data no topo.</p>
            </Trecho>
          </div>
        </Moldura>
      </main>
      <Rodape />
      <Movimento />
    </>
  );
}
