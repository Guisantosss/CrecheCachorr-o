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
