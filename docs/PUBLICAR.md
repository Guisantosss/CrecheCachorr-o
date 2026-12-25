# Publicar

O site fica no GitHub Pages. A cada envio para `main`, o fluxo
[`publicar.yml`](../.github/workflows/publicar.yml) instala, monta, confere os tipos e põe no ar.
O andamento aparece na aba [Actions](https://github.com/Guisantosss/CrecheCachorr-o/actions).

Se algo falhar, a versão anterior continua no ar.

## Configuração do repositório

Em Settings > Pages, "Source" precisa estar em **GitHub Actions**. Já está feito.

## Usar um domínio próprio

1. Compre o domínio, por exemplo no [Registro.br](https://registro.br).
2. No painel do domínio, crie um registro `CNAME` de `www` para `guisantosss.github.io`. Para o endereço
   sem `www`, siga a [página do GitHub sobre domínios](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Em Settings > Pages, escreva o domínio em "Custom domain", salve e marque "Enforce HTTPS".
4. Na aba Actions, abra "Publicar no GitHub Pages" e clique em "Run workflow".

O endereço usado nos links, no Google e na imagem de compartilhamento se ajusta sozinho nesse
envio. Depois, atualize o link no README e em `URL_SITE`, no arquivo `src/content/empresa.ts`.

## Publicar na Cloudflare

O repositório já está pronto para isso: `wrangler.jsonc` diz qual pasta publicar e `public/_headers`
acrescenta cabeçalhos de segurança que o GitHub Pages não permite.

1. No painel da Cloudflare, em Workers & Pages, crie um projeto importando este repositório do GitHub.
   Use o nome `creche-do-cachorrao`, o comando de build `npm run build` e o de publicação `npx wrangler deploy`.
2. Nas variáveis de build, crie `NEXT_PUBLIC_SITE_URL` com o endereço final do site, sem barra no fim.
   Não crie `NEXT_PUBLIC_BASE_PATH`.
3. Ligue o domínio próprio ao projeto, na parte de domínios.
4. Em `src/content/empresa.ts`, troque `hospedagem` para a Cloudflare. A página de privacidade cita esse nome.
5. Com tudo no ar, desligue o GitHub Pages em Settings > Pages e apague `.github/workflows/publicar.yml`,
   para não ficarem dois sites iguais.

## Aparecer no Google

O site já leva título, descrição, mapa do site e os dados da empresa no formato que o Google lê.
Com o endereço definitivo no ar:

1. No [Perfil da Empresa](https://business.google.com), ponha o endereço em "Site" e confira se
   telefone, endereço e horário estão iguais aos do site.
2. No [Search Console](https://search.google.com/search-console), adicione o domínio, confirme que é
   seu e envie o endereço do mapa do site, terminado em `/sitemap.xml`.
3. Ainda lá, cole o endereço do site em "Inspeção de URL" e clique em "Solicitar indexação".

O Google pode levar de dias a semanas para mostrar um site novo.

## Outra hospedagem

`npm run build` gera a pasta `out/`, que funciona em qualquer hospedagem de arquivos. Antes, defina:

| Variável | Valor |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Endereço completo, sem barra no fim |
| `NEXT_PUBLIC_BASE_PATH` | A pasta do site, como `/CrecheCachorr-o`. Vazio quando ele fica na raiz do domínio |

## Se der errado

- **Site sem estilo ou sem fotos:** a pasta em `NEXT_PUBLIC_BASE_PATH` não bate com o endereço.
- **Mudança não apareceu:** veja se o envio terminou na aba Actions e atualize a página com Ctrl + F5.
- **Imagem antiga ao compartilhar no WhatsApp:** ele guarda a anterior por um tempo.
