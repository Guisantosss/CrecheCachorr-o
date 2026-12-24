import type { AnchorHTMLAttributes, ReactNode } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { Marca } from "@/components/Marcas";
import { MIDIA, type ChaveFoto } from "@/content/midia";
import { cn } from "@/lib/utils";

export function Moldura({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[78rem] px-6 sm:px-10", className)}>{children}</div>;
}

const externo = (href?: string) =>
  href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

type PropsLink = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Ação principal. `whatsapp` põe o símbolo dele antes do texto. */
export function Botao({
  children,
  className,
  tom = "folha",
  whatsapp = false,
  ...props
}: PropsLink & { tom?: "folha" | "claro"; whatsapp?: boolean }) {
  return (
    <a
      {...externo(props.href)}
      {...props}
      className={cn(
        "group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-5 min-[375px]:px-7 font-semibold transition-[background-color,color,transform] duration-300 ease-calmo active:scale-[0.98]",
        tom === "folha" ? "bg-folha text-branco hover:bg-mata" : "bg-broto text-mata hover:bg-branco",
        className,
      )}
    >
      {whatsapp && (
        <Marca
          nome="whatsapp"
          className="transition-transform duration-500 ease-calmo group-hover:-rotate-12 group-hover:scale-110"
        />
      )}
      {children}
    </a>
  );
}

/** Ação secundária: texto sublinhado, sem caixa. */
export function LinkTexto({ children, className, ...props }: PropsLink) {
  return (
    <a
      {...externo(props.href)}
      {...props}
      className={cn(
        "inline-flex min-h-11 items-center font-semibold underline decoration-current/30 decoration-[1.5px] underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-current",
        className,
      )}
    >
      {children}
    </a>
  );
}

/** Perfil no Instagram: símbolo e @. */
export function PerfilInstagram({ href, className }: { href: string; className?: string }) {
  return (
    <a
      {...externo(href)}
      href={href}
      className={cn(
        "inline-flex min-h-13 items-center gap-2.5 rounded-full border-[1.5px] border-current/35 px-4 min-[375px]:px-6 font-semibold transition-colors duration-300 hover:border-current",
        className,
      )}
    >
      <Marca nome="instagram" />
      <span>
        <span className="sr-only">Instagram: </span>@{href.split("/")[3]}
      </span>
    </a>
  );
}

/** Cinco estrelas preenchidas na proporção exata da nota. */
export function Estrelas({
  nota,
  className,
  vazia = "fill-linha",
}: {
  nota: number;
  className?: string;
  /** Cor da parte não preenchida. */
  vazia?: string;
}) {
  const fila = (classe: string) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={cn("size-[1em] shrink-0 stroke-0", classe)} />
    ));
  return (
    <span aria-hidden="true" className={cn("relative inline-flex text-lg", className)}>
      <span className="flex">{fila(vazia)}</span>
      <span className="absolute inset-0 flex overflow-hidden" style={{ width: `${(nota / 5) * 100}%` }}>
        {fila("fill-estrela")}
      </span>
    </span>
  );
}

/** Foto do registro em midia.ts. */
export function Foto({
  espaco,
  sizes,
  className,
}: {
  espaco: ChaveFoto;
  sizes: string;
  className?: string;
}) {
  const foto = MIDIA[espaco];
  return <Image src={foto.src} alt={foto.alt} fill sizes={sizes} className={cn("object-cover", className)} />;
}

/** Foto em uma janela que se abre ao entrar na tela, com a imagem deslizando por trás. */
export function Janela({
  espaco,
  sizes,
  className,
}: {
  espaco: ChaveFoto;
  sizes: string;
  className?: string;
}) {
  return (
    <div data-rolagem="passagem" className={cn("janela relative", className)}>
      <div className="janela-foto absolute inset-x-0 -inset-y-[7%]">
        <Foto espaco={espaco} sizes={sizes} />
      </div>
    </div>
  );
}
