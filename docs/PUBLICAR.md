# Publicar

O site fica na Cloudflare Pages, em [crechedocachorrao.pages.dev](https://crechedocachorrao.pages.dev).
A cada envio para `main`, ela monta e põe no ar sozinha. O andamento aparece no
[painel da Cloudflare](https://dash.cloudflare.com), em Workers & Pages > `crechedocachorrao`.

Se algo falhar, a versão anterior continua no ar. Cada pull request ganha uma prévia com endereço próprio.

## Configuração do projeto na Cloudflare

| Campo | Valor |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Variável `NEXT_PUBLIC_SITE_URL` | `https://crechedocachorrao.pages.dev` |

Os cabeçalhos de segurança estão em `public/_headers`.

## Usar um domínio próprio

1. Compre o domínio, por exemplo no [Registro.br](https://registro.br).
2. No projeto da Cloudflare, abra "Custom domains", adicione o domínio e siga as instruções da tela.
3. Troque `NEXT_PUBLIC_SITE_URL` pelo endereço novo, sem barra no fim, e publique de novo.
4. Atualize o endereço no README, em `URL_SITE` (`src/content/empresa.ts`) e na pasta `endereco-antigo/`.

## Aparecer no Google

O site já leva título, descrição, mapa do site e os dados da empresa no formato que o Google lê.

1. No [Perfil da Empresa](https://business.google.com), ponha o endereço em "Site" e confira se
   telefone, endereço e horário estão iguais aos do site.
2. No [Search Console](https://search.google.com/search-console), adicione o endereço, confirme que é
   seu e envie o mapa do site: `https://crechedocachorrao.pages.dev/sitemap.xml`.
3. Ainda lá, cole o endereço do site em "Inspeção de URL" e clique em "Solicitar indexação".

O Google pode levar de dias a semanas para mostrar um site novo.

## Endereço antigo

`guisantosss.github.io/CrecheCachorr-o` só leva para o endereço novo. Como o repositório mudou de nome,
essa página agora fica no repositório [guisantosss.github.io](https://github.com/Guisantosss/guisantosss.github.io).

A pasta `endereco-antigo/`, publicada por `.github/workflows/endereco-antigo.yml`, faz o mesmo em
`guisantosss.github.io/site-creche-do-cachorrao`.

## Outra hospedagem

`npm run build` gera a pasta `out/`, que funciona em qualquer hospedagem de arquivos. Antes, defina:

| Variável | Valor |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Endereço completo, sem barra no fim |
| `NEXT_PUBLIC_BASE_PATH` | A pasta do site, se ele não ficar na raiz do domínio, como `/creche` |

Ajuste também `hospedagem` em `src/content/empresa.ts`, que a página de privacidade cita.

## Se der errado

- **Site sem estilo ou sem fotos:** a pasta em `NEXT_PUBLIC_BASE_PATH` não bate com o endereço.
- **Mudança não apareceu:** veja se o envio terminou no painel da Cloudflare e atualize a página com Ctrl + F5.
- **Imagem antiga ao compartilhar no WhatsApp:** ele guarda a anterior por um tempo.
