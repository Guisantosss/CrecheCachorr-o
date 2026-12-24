/**
 * Gera public/img/ a partir de imagens/: cada foto em WebP, em várias larguras.
 * O navegador baixa só a que cabe na tela. Roda sozinho antes de `dev` e `build`
 * e pula o que já está pronto. Nunca amplia: acima do original, repete o original.
 */
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";
import larguras from "./larguras.json" with { type: "json" };

const ORIGEM = "imagens";
const DESTINO = "public/img";
const LARGURAS = [...larguras.pequenas, ...larguras.tela];

const idade = (caminho) =>
  stat(caminho).then(
    (s) => s.mtimeMs,
    () => 0,
  );

await mkdir(DESTINO, { recursive: true });
const fotos = (await readdir(ORIGEM)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const esperadas = new Set();
let feitas = 0;

for (const foto of fotos) {
  const origem = `${ORIGEM}/${foto}`;
  const alterada = await idade(origem);
  for (const largura of LARGURAS) {
    const nome = `${parse(foto).name}-${largura}.webp`;
    esperadas.add(nome);
    if ((await idade(`${DESTINO}/${nome}`)) >= alterada) continue;
    await sharp(origem)
      .rotate()
      .resize({ width: largura, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(`${DESTINO}/${nome}`);
    feitas++;
  }
}

for (const antiga of await readdir(DESTINO)) {
  if (!esperadas.has(antiga)) await rm(`${DESTINO}/${antiga}`);
}
console.log(`imagens: ${fotos.length} fotos, ${feitas} arquivos gerados`);
