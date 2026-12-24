# Creche do Cachorrão

Landing page da Creche do Cachorrão: clínica veterinária, creche e hotel para cães em Canoas/RS,
com a Dra. Nathalie Borges, médica veterinária, à frente.

**No ar em [guisantosss.github.io/CrecheCachorr-o](https://guisantosss.github.io/CrecheCachorr-o/)**

![Topo do site: a logo, a frase "Seu cão em boas mãos." e a foto de um homem abraçado a um golden no gramado](docs/inicio.jpg)

É uma página só, sem cadastro: todo botão abre o WhatsApp com a mensagem já escrita.

## Rodar no computador

Precisa do [Node](https://nodejs.org) 20.11 ou mais novo.

```bash
npm install
npm run dev        # abre em http://localhost:3000
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Site em modo de edição |
| `npm run build` | Gera o site pronto na pasta `out/` |
| `npm start` | Mostra a pasta `out/`, depois do build |
| `npm run typecheck` | Confere os tipos |

## Documentação

- [Editar o site](docs/EDITAR.md): textos, telefone, horário, fotos, avaliações e cores
- [Publicar](docs/PUBLICAR.md): como vai ao ar, domínio próprio e o que fazer se falhar
- [Como funciona](docs/COMO-FUNCIONA.md): pastas, seções, animações e decisões

## Feito com

Next.js 15 (exportação estática), React 19, TypeScript e Tailwind CSS 4. As animações são em
JavaScript puro, sem biblioteca. Hospedado no GitHub Pages.

## Licença

O código está sob a [licença MIT](LICENSE). As fotos, os textos, o nome e a logo são da Creche do
Cachorrão e da Dra. Nathalie Borges, e não fazem parte dela. O mapa é © colaboradores do
[OpenStreetMap](https://www.openstreetmap.org/copyright).
