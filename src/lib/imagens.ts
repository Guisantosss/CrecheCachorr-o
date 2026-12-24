/**
 * Endereço de cada foto no tamanho pedido pelo navegador.
 * Os arquivos são gerados por scripts/imagens.mjs: /img/mapa.jpg em 640 px
 * é servida como /img/mapa-640.webp.
 */
export default function enderecoDaImagem({ src, width }: { src: string; width: number }): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
