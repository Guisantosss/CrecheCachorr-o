import type { Metadata } from "next";
import Link from "next/link";
import { Patinha } from "@/components/Marcas";
import { LinkTexto } from "@/components/ui";
import { MENSAGENS, linkWhatsapp } from "@/content/empresa";

export const metadata: Metadata = {
  title: "Página não encontrada",
  // fora do Google, e sem herdar o endereço da página inicial
  robots: { index: false, googleBot: { index: false } },
  alternates: { canonical: null },
};

export default function NaoEncontrada() {
  return (
    <main className="fundo-mata flex min-h-svh flex-col items-start justify-center gap-6 bg-mata px-6 text-branco sm:px-[12vw]">
      <Patinha className="size-14 text-broto" />
      <h1 className="text-[clamp(2.6rem,7vw,6rem)]">Essa página fugiu do pátio.</h1>
      <p className="max-w-[28rem] text-lg text-branco/80">
        O endereço não existe ou mudou. No início você encontra o consultório, a creche e o hotel.
      </p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <Link
          href="/"
          className="inline-flex min-h-13 items-center rounded-full bg-broto px-7 font-semibold text-mata transition-colors duration-300 hover:bg-branco"
        >
          Voltar ao início
        </Link>
        <LinkTexto href={linkWhatsapp(MENSAGENS.geral)}>Falar no WhatsApp</LinkTexto>
      </div>
    </main>
  );
}
