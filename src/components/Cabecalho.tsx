import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Marca } from "@/components/Marcas";
import { Botao, Moldura } from "@/components/ui";
import { EMPRESA, MENSAGENS, linkWhatsapp } from "@/content/empresa";

const NAVEGACAO = [
  { rotulo: "Consultório", href: "#consultorio" },
  { rotulo: "Creche", href: "#creche" },
  { rotulo: "Hotel", href: "#hotel" },
  { rotulo: "Dra. Nathalie", href: "#sobre" },
  { rotulo: "O espaço", href: "#local" },
  { rotulo: "Onde fica", href: "#contato" },
];

export function Cabecalho() {
  return (
    <>
      <header data-cabecalho className="cabecalho fixed inset-x-0 top-0 z-40">
        <Moldura className="barra flex items-center justify-between gap-6">
          <a href="#inicio" aria-label="Creche do Cachorrão, voltar ao início" className="logo self-start">
            <Image src="/img/logo-creche.png" alt="" width={420} height={537} loading="eager" sizes="110px" className="logo-escuro h-full w-auto" />
            <Image src="/img/logo-creche-clara.png" alt="" width={420} height={537} priority sizes="110px" className="logo-claro h-full w-auto" />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAVEGACAO.map((item) => (
              <a key={item.href} href={item.href} data-nav className="menu-link py-1 text-[0.95rem] font-medium">
                {item.rotulo}
              </a>
            ))}
            <a
              href={EMPRESA.redes.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da creche"
              className="-mx-2 grid size-11 place-items-center"
            >
              <Marca nome="instagram" className="size-[1.35rem]" />
            </a>
            <Botao href={linkWhatsapp(MENSAGENS.geral)} whatsapp className="min-h-11 px-5 whitespace-nowrap text-[0.95rem]">
              Falar no WhatsApp
            </Botao>
          </nav>

          <button
            type="button"
            data-abrir-menu
            aria-label="Abrir menu"
            className="-mr-2.5 grid size-11 cursor-pointer place-items-center lg:hidden"
          >
            <Menu aria-hidden="true" />
          </button>
        </Moldura>
      </header>

      <dialog data-menu aria-label="Menu" className="menu fundo-mata bg-mata text-branco">
        <div className="flex h-full flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <Image src="/img/logo-creche-clara.png" alt="Creche do Cachorrão" width={420} height={537} sizes="110px" className="mt-3 h-28 w-auto self-start deitado:h-20" />
            <button type="button" aria-label="Fechar menu" className="-mr-2.5 grid size-11 cursor-pointer place-items-center">
              <X aria-hidden="true" />
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-center gap-1 deitado:grid deitado:grid-cols-2 deitado:content-center">
            {NAVEGACAO.map((item, i) => (
              <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                <a href={item.href} className="font-display block py-2.5 text-4xl font-semibold tracking-[-0.03em] deitado:py-1.5 deitado:text-2xl">
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <Botao href={linkWhatsapp(MENSAGENS.geral)} tom="claro" whatsapp>
            Falar no WhatsApp
          </Botao>
          <p className="mt-4 text-center text-sm text-branco/70 deitado:hidden">
            {EMPRESA.horario.map((h) => (
              <span key={h.texto} className="block">
                {h.texto}
              </span>
            ))}
          </p>
        </div>
      </dialog>
    </>
  );
}
