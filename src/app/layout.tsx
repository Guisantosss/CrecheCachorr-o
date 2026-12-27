import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { EMPRESA, URL_SITE } from "@/content/empresa";
import "./globals.css";

/** Títulos e números. */
const fonteDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--fonte-display",
  display: "swap",
});

/** Texto corrido, da mesma família. */
const fonteTexto = Red_Hat_Text({
  subsets: ["latin"],
  variable: "--fonte-texto",
  display: "swap",
});

const TITULO = "Consultório veterinário, creche e hotel para cães em Canoas | Creche do Cachorrão";

const DESCRICAO =
  "Consultório veterinário, creche e hotel para cães em Canoas/RS, no mesmo lugar, com a Dra. Nathalie Borges, médica veterinária. Nota 4,7 no Google.";

export const metadata: Metadata = {
  // Só o domínio: o Next já põe a pasta do site (basePath) nas imagens.
  metadataBase: new URL(new URL(URL_SITE).origin),
  title: {
    default: TITULO,
    template: "%s · Creche do Cachorrão",
  },
  description: DESCRICAO,
  applicationName: EMPRESA.nome,
  alternates: { canonical: `${URL_SITE}/` },
  keywords: [
    "consultório veterinário em Canoas",
    "médica veterinária em Canoas",
    "creche para cães em Canoas",
    "hotel para cães Canoas",
    "cuidador de cachorro Canoas",
    "cuidado animal Canoas RS",
    "Creche do Cachorrão",
  ],
  authors: [{ name: EMPRESA.nome }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${URL_SITE}/`,
    siteName: EMPRESA.nome,
    title: TITULO,
    description: DESCRICAO,
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const LIGAR_ANIMACAO = `(function(c){c.add("js");try{if(localStorage.getItem("animacao")==="desligada")return}catch(e){}c.add("anima")})(document.documentElement.classList)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonteDisplay.variable} ${fonteTexto.variable}`} suppressHydrationWarning>
      <body>
        {/* Liga os estados de animação antes da primeira pintura, a não ser que o visitante tenha desligado no rodapé. */}
        <script dangerouslySetInnerHTML={{ __html: LIGAR_ANIMACAO }} />

        <a
          href="#inicio"
          className="sr-only rounded-full bg-folha px-5 py-3 text-branco focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70]"
        >
          Pular para o conteúdo
        </a>

        {children}
      </body>
    </html>
  );
}
