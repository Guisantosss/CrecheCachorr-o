import type { NextConfig } from "next";
import larguras from "./scripts/larguras.json";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Site estático: `npm run build` gera a pasta out/, que roda em qualquer hospedagem.
  output: "export",
  // No GitHub Pages o site mora em /CrecheCachorr-o. Com domínio próprio, fica vazio.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  // Fixa a raiz do projeto: evita que o Next escolha um lockfile de fora da pasta.
  outputFileTracingRoot: import.meta.dirname,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imagens.ts",
    deviceSizes: larguras.tela,
    imageSizes: larguras.pequenas,
  },
};

export default nextConfig;
