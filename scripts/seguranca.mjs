/**
 * Põe em cada página de out/ uma política de segurança (CSP): o navegador só roda
 * os scripts que saíram deste build e só carrega arquivos do próprio site.
 * Vai em uma <meta> porque muda a cada build. Os cabeçalhos fixos estão em public/_headers.
 * Roda sozinho depois do build. Ao usar um serviço de fora (mapa, vídeo, contador
 * de visitas), acrescente o endereço dele aqui e na página de privacidade.
 */
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";

const PASTA = "out";
const CHARSET = /<meta charset="utf-8"\s*\/?>/i;
const SCRIPT_NA_PAGINA = /<script(?![^>]*\ssrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi;

const paginas = (await readdir(PASTA, { recursive: true })).filter((f) => f.endsWith(".html"));

for (const pagina of paginas) {
  const caminho = `${PASTA}/${pagina}`;
  const html = await readFile(caminho, "utf8");
  if (!CHARSET.test(html)) throw new Error(`${caminho}: não achei a <meta charset> para pôr a política depois dela`);

  const assinaturas = [...html.matchAll(SCRIPT_NA_PAGINA)].map(
    ([, codigo]) => `'sha256-${createHash("sha256").update(codigo).digest("base64")}'`,
  );
  const politica = [
    "default-src 'none'",
    `script-src 'self' ${[...new Set(assinaturas)].join(" ")}`,
    // as animações escrevem estilos direto nos elementos
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");

  await writeFile(
    caminho,
    html.replace(CHARSET, (charset) => `${charset}<meta http-equiv="Content-Security-Policy" content="${politica}"/>`),
  );
}
console.log(`segurança: política aplicada em ${paginas.length} páginas`);
