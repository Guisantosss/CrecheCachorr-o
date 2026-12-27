# Editar o site

Cada mudança enviada para o ramo `main` vai ao ar sozinha, em poucos minutos.
Dá para editar direto no GitHub: abra o arquivo, clique no lápis, mude e clique em "Commit changes".

## Onde fica cada coisa

| Preciso mudar | Arquivo |
| --- | --- |
| Telefone, endereço, horário, nota do Google, Instagram, mensagens do WhatsApp | `src/content/empresa.ts` |
| Textos do consultório, da creche, do hotel e do cuidador | `src/content/servicos.ts` |
| Avaliações | `src/content/depoimentos.ts` |
| Fotos e as descrições delas | `imagens/` e `src/content/midia.ts` |
| Passo a passo da creche | `src/components/Passos.tsx` |
| História | `src/components/Historia.tsx` |
| Quais cães aparecem no carrossel, e em que ordem | `src/components/Galeria.tsx` |
| Política de privacidade | `src/app/privacidade/page.tsx` |
| CNPJ (rodapé e privacidade) e razão social (só privacidade) | `src/content/empresa.ts`, em `juridico` |
| Ordem das seções | `src/app/page.tsx` |
| Título e descrição que aparecem no Google | `src/app/layout.tsx` |
| Cores e fontes | começo de `src/app/globals.css` |

Os outros textos ficam no componente da própria seção, em `src/components/`.

## Mudar o horário ou o telefone

Mude só em `src/content/empresa.ts`. O menu, o contato, o rodapé e os dados que o Google lê
acompanham. No horário, `texto` é o que aparece na página; `dias`, `abre` e `fecha` são para o
Google. Mude os dois, e deixe igual ao perfil da empresa no Google.

## Trocar uma foto

1. Salve a foto em `imagens/`, com nome em minúsculas, sem acento e sem espaço. Exemplo: `patio-novo.jpg`.
   O ideal é de 1600 a 2400 px no maior lado. As versões leves são feitas sozinhas.
2. Em `src/content/midia.ts`, troque o nome do arquivo no `src` da foto. O começo, `/img/`, não muda.
3. Reescreva o `alt` descrevendo a cena. Ele é lido para quem não enxerga e também pelo Google.
4. Apague de `imagens/` a foto que saiu.

Use só fotos da casa, com autorização dos tutores.

## Pôr uma foto nova no carrossel

Registre a foto em `src/content/midia.ts`, como acima, e acrescente o nome dela na lista `TURMA`
de `src/components/Galeria.tsx`.

## Antes de pôr um serviço de fora no site

Mapa do Google, vídeo do YouTube, contador de visitas ou formulário mudam o que acontece com os dados
de quem visita. Primeiro:

1. Atualize o texto e a data em `src/app/privacidade/page.tsx`.
2. Libere o endereço do serviço em `scripts/seguranca.mjs`. Sem isso, o navegador bloqueia.

## Atualizar as avaliações

A nota e o total estão em `src/content/empresa.ts`. Os trechos estão em `src/content/depoimentos.ts`:
copie do Google e, se quiser, preencha `autor` e `data`.
