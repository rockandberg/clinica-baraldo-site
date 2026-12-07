# 03 — Design system

Duas fontes, papéis distintos:
- **Identidade (o que se vê como marca):** paleta e tipografia do site anterior, preservadas.
- **Composição (como a página é construída):** o estilo editorial extraído de enumeramolecular.com — moldura de 10 px, blocos de cantos arredondados empilhados, títulos monumentais em dois tons, filetes finos, microrrótulos em caixa alta, movimento suave.

Arquivos: `src/assets/css/tokens.css` (variáveis) e `src/assets/css/main.css` (componentes).

## 1. Cores

Nenhuma cor nova de marca. Os HEX vêm das variáveis do site anterior.

| Token | HEX | Papel |
|---|---|---|
| `--brand-choco` | #624f48 | Primária: logotipo, bloco "Como chegar", eyebrows |
| `--brand-choco-dk` | #3e322d | Texto, hero, seções escuras, barra superior, rodapé |
| `--brand-areia` | #f5f1ea | Fundo principal |
| `--brand-paper` | #fbf9f4 | Superfícies claras (seções alternadas, cards) |
| `--brand-ovelha` | #c5bfb3 | Neutro de apoio |
| `--brand-mel` | #c19a6b | Acento pontual **somente sobre fundo escuro** |
| `--brand-mel-dk` | #9a743f | Filete das eyebrows sobre fundo claro |
| `--c-ink-2` | #5f554e | Texto secundário, rótulos (cor de texto do site anterior) |

Derivações (só transparência/luminosidade das cores acima): filetes `rgba(62,50,45,.14)`, segundo tom dos títulos, textos sobre escuro.

**Verde WhatsApp** (`#1b8447`, ícone `#25d366`): cor de sistema reservada ao botão de WhatsApp, como pede o debrief ("deixar WhatsApp verde"). Escurecida para garantir contraste AA (4,7:1) com texto branco.

**Regras:** o dourado (mel) nunca é usado como fundo nem em grandes áreas; não há verde decorativo; o bege é o próprio fundo da marca (areia).

### Acessibilidade de cor
Todos os textos passam WCAG AA (verificação automática em 12 páginas). Para isso, rótulos pequenos usam `--c-ink-2` em vez do taupe `#8d8278` (3,3:1) e as eyebrows usam chocolate com o filete em mel.

## 2. Tipografia

| Papel | Família | Tamanho (fluido) | Entrelinha |
|---|---|---|---|
| Hero | Cormorant Garamond 400 | 46 → 118 px | 0,96 |
| Display 1 (título de página) | Cormorant Garamond 400 | 46 → 132 px | 0,96 |
| Display 2 | Cormorant Garamond 400 | 40 → 96 px | 0,96 |
| H2 de seção | Cormorant Garamond 400 | 34 → 70 px | 1,02 |
| H3 | Cormorant Garamond 500 | 26 → 40 px | 1,12 |
| Lead | Montserrat 400 | 17 → 20 px | 1,65 |
| Texto | Montserrat 400 | 15,5 → 17 px | 1,75 |
| Eyebrow / rótulo / botão | Montserrat 600, CAIXA ALTA | 12,5 px, espaçamento .3em / .16em | — |

- **Títulos em dois tons** (assinatura Enumera): primeira parte em tinta cheia, segunda em itálico a 42 % (`<em>`). Ex.: "Tradição que evolui *no cuidado do ouvido, nariz e garganta.*"
- Eyebrow precedida de filete de 28 px (equivalente ao `//` do Enumera).
- Hifenização automática em títulos para palavras longas ("otorrinolaringologia") em telas estreitas.

## 3. Grid e espaços

| Token | Desktop | ≤ 1240 | ≤ 768 |
|---|---|---|---|
| Container | 1360 px | — | — |
| Margem lateral (`--gutter`) | 60 | 40 | 22 |
| Moldura (`--frame`) | 10 | 10 | 6 |
| Espaço vertical de seção | 140 | 112 | 80 |
| Raio dos blocos empilhados | 32 | 26 | 22 |
| Raio de molduras/cards | 18 | 18 | 14 |

Composição assimétrica: título largo à esquerda, texto em coluna estreita (≈ 34 rem) à direita, separado por filete vertical (`.phero__aside`, `.hero__lead`).

## 4. Componentes

| Componente | Classe | Notas |
|---|---|---|
| Barra superior | `.topbar` | Endereço (→ Waze), horários, telefone, WhatsApp — texto ampliado (debrief) |
| Cabeçalho | `.header` | Logotipo maior (debrief), menu com submenus acessíveis, CTA verde "Fale com a gente"; encolhe ao rolar |
| Hero emoldurado | `.hero__frame` | Bloco chocolate de cantos arredondados, título monumental, foto encaixada, selo "42 anos" |
| Faixa de endereço | `.addr` | Endereço legível + Waze + Google Maps logo abaixo do hero (debrief) |
| Bloco empilhado | `.section.stack` | Sobe 32 px sobre o bloco anterior com cantos arredondados |
| Régua de seção | `.sec-rule` | Dois microrrótulos sobre filete |
| Números | `.numbers` | 4 números grandes do debrief |
| Médico | `.doc` / `.profile` | Foto grande + texto ao lado (debrief) |
| Lista de temas | `.cond` | 6 tópicos numerados com seta |
| Área | `.area` | Cabeçalho fixo + lista (exames, cirurgias, especialidades) |
| Passos | `.steps` | 2, 3 ou 5 colunas, numeração em itálico |
| FAQ | `.faq` | `<details>` nativo, ícone ± |
| Depoimentos | `.reviews` | Cards estilo Google, carrossel com setas e rolagem |
| Como chegar | `.visit` | Bloco marrom, endereço/horário/telefone/WhatsApp legíveis, mapa carregado sob demanda |
| CTA final | `.closing` | Foto real + escurecimento só na base + WhatsApp e telefone |
| Barra mobile | `.mbar` | Fixa: Ligar · Como chegar · WhatsApp (debrief) |
| Botões | `.btn` | Pílula, preenchimento que sobe no hover; variantes whatsapp, ghost, ghost-light, light, sm |

## 5. Movimento

- Easing único `cubic-bezier(.165,.84,.44,1)` (Enumera), durações 0,25 / 0,5 / 0,9 / 1,3 s.
- Títulos revelados palavra por palavra por máscara; blocos e imagens com fade + subida curta; leve parallax na foto do hero.
- `prefers-reduced-motion`: todas as animações são desativadas e o conteúdo aparece imediatamente.
- Sem JavaScript, todo o conteúdo fica visível (as animações dependem da classe `.js`).

## 6. Mobile

Desenhado especificamente, não apenas reduzido: menu em tela cheia com foco preso, hero reorganizado (título → foto → texto → botões de largura total), barra de contato fixa, carrossel de depoimentos com rolagem por toque, botões de 54 px de altura. Testado de 320 a 1920 px sem rolagem horizontal.
