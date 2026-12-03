# NortePet

Trabalho prático de Programação Web - Cliente (ISLA Gaia).

## Grupo
- Matheus Palmeira Dantas
- Duarte Silva
- António Francisco Santos

## Tema
NortePet — serviço fictício de pet sitting e visitas ao domicílio para animais de companhia em Vila Nova de Gaia.

## Público-alvo
Pessoas de Vila Nova de Gaia que precisam de apoio temporário para cuidar dos seus animais, por exemplo durante o trabalho ou uma viagem.

## Objetivo
Apresentar o serviço, explicar as opções de acompanhamento e permitir que potenciais clientes encontrem os contactos.

## Páginas do sítio
| Página | Ficheiro |
|---|---|
| Início | index.html |
| Serviços | servicos.html |
| Contacto | contacto.html |
| Artigo | artigo.html |
| Acessibilidade | acessibilidade.html |

## Documentação
- Mapa do sítio: sitemap.md
- Wireframes: docs/wireframe-index.png, docs/wireframe-servicos.png, docs/wireframe-contacto.png
- Planeamento: planeamento.md
- Guia de estilo: docs/guia-estilo.md
- Relatório de validação: docs/relatorio-validacao-E3.md

## Framework CSS — Entrega 7

Framework final: Bootstrap 5.3.9, carregado por CDN (apenas CSS).

A decisão está fundamentada em `docs/decisao-framework.md`, com base na
comparação de `comparacao.html`. O Foundation e o W3.CSS só existem nas
demonstrações da pasta `comparacao/`, não no sítio final.

As personalizações estão em `estilos.css` e `bootstrap-personalizado.css`,
sem alterar o código original do Bootstrap.

Documentação: https://getbootstrap.com/docs/5.3/


---

## Entrega E8 — Versão final

### Descrição

O NortePet é um projeto académico de um sítio
Web fictício dedicado a serviços para animais
de estimação, desenvolvido na unidade curricular
de Programação Web - Cliente do ISLA Gaia.

O sítio foi desenvolvido com HTML5, CSS3,
Bootstrap 5.3.9 e JavaScript.

### Aceder ao projeto

Site publicado:
https://matheusgp50-svg.github.io/norte-pet/

Repositório:
https://github.com/matheusgp50-svg/norte-pet

### Instruções de utilização

1. Aceder ao site publicado através do link.
2. Utilizar o menu para navegar pelas páginas.
3. Na página Serviços, experimentar os filtros.
4. Na página Contacto, testar a validação do
   formulário.
5. Na página inicial, ativar e desativar
   o modo de alto contraste.
6. Consultar o artigo sobre IA e
   acessibilidade Web.

Para executar localmente, descarregar o
repositório e abrir o ficheiro index.html
num navegador. Algumas funcionalidades
dependem dos recursos externos do Bootstrap.

O formulário é demonstrativo e não envia dados.

### Funcionalidades JavaScript da E8

- Validação acessível do formulário de contacto,
  com mensagens de erro e identificação dos
  campos inválidos.
- Filtragem interativa dos serviços por categoria.
- Alternador de alto contraste com atualização
  do estado acessível através de aria-pressed.

### Validação do código

Nu HTML Checker:
- Cinco páginas validadas.
- Zero erros HTML.

W3C CSS Validator:
- estilos.css: 0 erros.
- bootstrap-personalizado.css: 0 erros.

### Resultados Lighthouse Mobile

| Página | Acessibilidade | SEO |
|---|---:|---:|
| Início | 100 | 100 |
| Serviços | 100 | 100 |
| Contacto | 100 | 100 |
| Artigo | 95 | 100 |
| Acessibilidade | 100 | 100 |

Todas as páginas atingiram pelo menos
90/100 nas duas categorias.

### Artigo sobre IA e acessibilidade

Foi desenvolvido um artigo sobre os contributos
da inteligência artificial para a acessibilidade
Web, incluindo uma experiência com cinco imagens,
comparação de textos alternativos e avaliação
segundo fidelidade, concisão e contexto.

Artigo HTML:
[Consultar artigo](artigo.html)

Artigo PDF:
[Descarregar PDF](docs/Artigo_NortePet_E8_final_1769_palavras.pdf)

### Documentação da auditoria

[Consultar auditoria E8](docs/auditoria-E8.md)

### Versões do projeto

O desenvolvimento foi organizado nas entregas
E1, E2, E3, E4, E5, E6, E7 e E8.

A E8 corresponde à versão final, incluindo
JavaScript, artigo completo, auditoria e
documentação para apresentação.

### Estado da entrega

- Funcionalidades JavaScript testadas.
- HTML e CSS validados sem erros.
- Acessibilidade e SEO acima dos mínimos.
- Artigo publicado em HTML e PDF.
- Auditoria final documentada.
