# Como funciona

## Pastas

```
imagens/             fotos originais
scripts/imagens.mjs  gera as versões leves em public/img/ (roda antes de dev e build)
scripts/seguranca.mjs  põe a política de segurança em cada página (roda depois do build)
src/app/             página, título, descrição, estilos, ícone e imagem de compartilhamento
src/components/      uma seção por arquivo; ui.tsx tem botões, links e molduras
src/content/         dados da empresa, serviços, fotos e avaliações
src/lib/             animações e endereço das imagens
```

## A página

1. **Topo**: banner com a logo, "Seu cão em boas mãos.", WhatsApp e nota do Google
2. **Frase**: por que clínica, creche e hotel ficam na mesma casa
3. **Dra. Nathalie** (`#sobre`): CRMV, o que ela atende e vacinação (`#vacinas`)
4. **Serviços** (`#clinica`, `#creche`, `#hotel`) e o cuidador em casa
5. **O espaço** (`#local`)
6. **A turma** (`#turma`): carrossel automático, com arrastar, setas do teclado e botão de pausa
7. **Convite** para a creche e **passo a passo** (`#como-comecar`)
8. **História** (`#historia`)
9. **Avaliações** (`#avaliacoes`)
10. **Contato** (`#contato`): visita, endereço, horário e mapa

A **política de privacidade** é uma página à parte, em `/privacidade`, com link no rodapé.

## Segurança

- O site é só arquivo pronto: não há servidor, banco de dados, senha nem formulário para atacar.
- `scripts/seguranca.mjs` põe em cada página uma lista do que o navegador pode carregar (CSP): só os
  arquivos do próprio site e os scripts que saíram do build. Na Cloudflare, `public/_headers` completa.
- Na publicação, as ações do GitHub ficam presas a uma versão exata e cada etapa tem só a permissão
  de que precisa. Todo mês o Dependabot abre um pull request com as atualizações.

## Animações

Os componentes são HTML com atributos `data-*`. `src/lib/movimento.ts` mede quanto cada trecho já
andou na tela e escreve esse valor, de 0 a 1, na variável `--p`. O que se move, e quanto, está em
`src/app/globals.css`.

- As animações rodam para todo mundo, mesmo com os efeitos desligados no Windows ou no celular.
  Quem se incomoda com movimento usa **Desligar animações**, no rodapé, e a escolha fica guardada
  no navegador. O carrossel continua, é lento e tem botão de pausa.
- Sem JavaScript, a página aparece inteira.

## Tamanhos de tela

- Até 767 px: uma coluna. De 768 px em diante: foto e texto lado a lado. De 1024 px em diante: menu
  completo e as cenas que ficam presas na tela.
- `deitado:` (celular deitado) e `curto:` (celular em pé, de tela baixa) são atalhos criados em
  `globals.css` para o que não cabe na altura.
- O passo a passo só prende a tela quando há 608 px de altura. Abaixo disso ele rola como o resto.

## Decisões

- **Cores e letra**: branco, o verde e o marrom da logo, dourado nas estrelas e um tom de mel.
  Red Hat Display nos títulos e Red Hat Text no texto.
- **Só cães**: a clínica não atende gatos. Eles aparecem apenas no desenho da logo.
- **Nada inventado**: preço, prazo e procedimento que não foram informados vão para o WhatsApp.
- **Dados para o Google** não incluem a nota, porque ele não aceita que a própria empresa marque
  avaliações sobre si mesma.
- **Logo**: `logo-creche.png` é para fundo claro, `logo-creche-clara.png` para fundo escuro, e
  `logo-familia.png` é só o desenho.
