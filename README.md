# Patinhas do Cerrado — Adoção Responsável de Animais (Uberaba, MG)

Projeto web desenvolvido para a disciplina **Linguagem de Script para Web** do curso de Análise e Desenvolvimento de Sistemas (IFTM — Campus Uberaba Parque Tecnológico). O site apresenta a iniciativa **Patinhas do Cerrado**, requisitos para adoção responsável e um catálogo dinâmico alimentado por JSON com filtragem, ordenação, totalizadores e favoritos persistidos no navegador.

## Funcionalidades

- **Páginas institucionais e de apoio:** apresentação da ONG, passo a passo da adoção responsável, checklist do adotante, tabela de perfis/cuidados e formulário de interesse (`index.html` e `sobre.html`).
- **Catálogo dinâmico (`catalogo.html` + `catalogo.js`):** carregamento assíncrono dos dados via `fetch` e `async/await` a partir de `dados.json`.
- **Renderização segura:** clonagem de `<template>` e preenchimento de conteúdo via `textContent`.
- **Filtros, ordenação e resumo:** busca por texto, filtro por categoria, filtro de vacinados, ordenação sem mutar o array original (`toSorted`) e cálculo de resumo/média com `reduce`.
- **Favoritos persistentes:** marcação e remoção de favoritos salvas em `localStorage`.
- **SEO e acessibilidade:** metadados, `robots.txt`, `sitemap.xml`, link para pular ao conteúdo e navegação com cabeçalho fixo no topo.

## Estrutura do Projeto

- `index.html` — Página inicial com animais em destaque, guia por porte, formulário de interesse e checklist lateral.
- `sobre.html` — Informações sobre a ONG, etapas da adoção responsável e cuidados após a adoção.
- `catalogo.html` — Página do catálogo dinâmico com controles de busca, categoria, ordenação e vacinação.
- `catalogo.js` — Lógica de carregamento do JSON, filtros, ordenação, resumo estatístico e favoritos em `localStorage`.
- `style.css` e `catalogo.css` — Estilos visuais, layout responsivo, cabeçalho fixo e estilização dos cartões e filtros.
- `dados.json` — Coleção com 12 registros de animais em formato JSON.
- `img/` — Imagens dos animais e imagem de capa para compartilhamento (`og-capa.png`).
- `prints/` — Capturas de tela de testes, validação e SEO.
- `robots.txt`, `sitemap.xml` e `SEO.md` — Arquivos e anotações de otimização para mecanismos de busca.

## Estrutura do `dados.json`

Cada item do array principal representa um animal disponível e reúne diferentes tipos de dados:

- `id` (`number`): identificador numérico único do registro.
- `nome` (`string`): nome do animal.
- `categoria` (`string`): categoria ou espécie/tipo do animal.
- `idadeMeses` (`number`): idade aproximada em meses.
- `vacinado` (`boolean`): indica se está vacinado (`true` ou `false`).
- `temperamento` (`array` de `string`): características comportamentais do animal.
- `abrigo` (`object`): objeto aninhado com informações de localização (como `bairro` e `cidade`).

## Como Executar

Como o catálogo carrega `dados.json` via `fetch`, abra o projeto por um servidor HTTP local (como a extensão **Live Server** no VS Code) ou acesse a versão publicada no **GitHub Pages**, em vez de abrir o arquivo diretamente pelo navegador (`file://`).
