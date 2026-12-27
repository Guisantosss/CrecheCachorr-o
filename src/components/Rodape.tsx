import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Marca } from "@/components/Marcas";
import { LinkTexto, Moldura } from "@/components/ui";
import { EMPRESA, MENSAGENS, linkWhatsapp } from "@/content/empresa";

export function Rodape() {
  return (
    <footer className="fundo-mata bg-mata pt-14 pb-[max(6rem,env(safe-area-inset-bottom))] text-branco lg:pb-14">
      <Moldura className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <Image src="/img/logo-creche-clara.png" alt="Creche do Cachorrão" width={420} height={537} sizes="180px" className="h-52 w-auto self-start" />
        <div className="text-branco/75">
          <p>
            Consultório veterinário, creche e hotel para cães
            <br />
            {EMPRESA.endereco.curto}
            <br />
            CNPJ {EMPRESA.juridico.cnpj}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm">
            <Link
              href="/privacidade"
              prefetch={false}
              className="inline-flex min-h-11 items-center underline decoration-branco/40 underline-offset-4 hover:text-branco"
            >
              Privacidade
            </Link>
            <button
              type="button"
              data-animacao
              className="so-com-js min-h-11 cursor-pointer underline decoration-branco/40 underline-offset-4 hover:text-branco"
            >
              Desligar animações
            </button>
          </div>
        </div>
        <ul className="grid gap-1">
          <li>
            <LinkTexto href={linkWhatsapp(MENSAGENS.geral)} className="gap-3">
              <Marca nome="whatsapp" /> {EMPRESA.telefone.exibicao}
            </LinkTexto>
          </li>
          <li>
            <LinkTexto href={EMPRESA.redes.instagram} className="gap-3">
              <Marca nome="instagram" /> @creche_do_cachorrao
            </LinkTexto>
          </li>
          <li>
            <LinkTexto href={EMPRESA.redes.instagramNathalie} className="gap-3">
              <Marca nome="instagram" /> @tatabborges.vet
            </LinkTexto>
          </li>
          <li>
            <LinkTexto href={EMPRESA.links.maps} className="gap-3">
              <MapPin aria-hidden="true" className="size-5" /> Como chegar
            </LinkTexto>
          </li>
        </ul>
      </Moldura>
    </footer>
  );
}

/** Atalho de contato no celular. Quem decide quando aparece é movimento.ts. */
export function WhatsappFlutuante() {
  return (
    <a
      data-flutuante
      href={linkWhatsapp(MENSAGENS.duvida)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="flutuante fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-folha text-branco ring-2 ring-branco/70 shadow-[0_8px_24px_-8px_rgb(21_48_27/0.6)] lg:hidden"
    >
      <Marca nome="whatsapp" className="size-7" />
    </a>
  );
}
