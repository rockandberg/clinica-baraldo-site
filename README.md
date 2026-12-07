# Clínica Baraldo — site v2

Novo site institucional da Clínica Baraldo (otorrinolaringologia, São José do Rio Preto).
Site estático multipáginas, sem framework nem dependências de runtime.

A primeira versão (`../Website Clinica Baraldo/`), o debrief e o acervo fotográfico **não foram alterados**.
Todo o trabalho novo está nesta pasta `site_v2/`.

## Estrutura

```
site_v2/
├── src/
│   ├── site.json            ← dados da clínica (telefone, WhatsApp, endereço, horários, GA4…)
│   ├── pages/*.html         ← uma página por arquivo, com bloco <!--meta {…}--> no topo
│   ├── partials/            ← layout (head, topo, menu, rodapé), ícones, depoimentos, visita, CTA
│   └── assets/
│       ├── css/tokens.css   ← design tokens (cores, tipografia, grid, raios, movimento)
│       ├── css/main.css     ← componentes
│       ├── js/main.js       ← interações (JavaScript puro, ~6,5 KB)
│       ├── brand/           ← logotipo, monograma, assinatura, favicon (SVG)
│       └── img/             ← fotos tratadas (WebP em várias larguras + OG JPEG)
├── tools/
│   ├── build.mjs            ← gera dist/ (Node ≥ 18, zero dependências)
│   └── process_images.py    ← curadoria/tratamento das fotos (Python 3 + Pillow)
├── docs/                    ← auditoria, curadoria, design system, relatório, pendências
└── dist/                    ← site pronto para publicar (gerado)
```

## Comandos

Gerar o site:

```bash
node tools/build.mjs
```

Visualizar localmente (http://localhost:4321):

```bash
python3 -m http.server 4321 --directory dist
```

Reprocessar as fotos (só se o acervo mudar):

```bash
python3 tools/process_images.py
```

## Como editar

- **Telefone, WhatsApp, endereço, horários, e-mail, GA4:** `src/site.json`. Os valores aparecem em todas as páginas via `{{site.chave}}`.
- **Texto de uma página:** `src/pages/<pagina>.html`. Título e descrição SEO ficam no bloco `meta` do topo.
- **Menu e rodapé:** `src/partials/layout.html`.
- **Depoimentos:** `src/partials/depoimentos.html`.
- **Imagens:** `<x-img name="recepcao" alt="…">` gera um `<img>` responsivo com `srcset` WebP e lazy loading; `<x-picture desktop="…" mobile="…">` faz direção de arte por breakpoint.

## Publicação

Enviar o conteúdo de `dist/` para a raiz da hospedagem (qualquer hospedagem estática ou Apache/Nginx).

- `404.html` deve ser configurada como página de erro (Apache: `ErrorDocument 404 /404.html`).
- `sitemap.xml` e `robots.txt` são gerados automaticamente com o domínio de `site.json → url`.
- Antes de publicar, resolver os itens de [docs/05_pendencias.md](docs/05_pendencias.md) — principalmente GA4, CEP e validações de conteúdo.

## Documentação

1. [Auditoria e inventário](docs/01_auditoria.md)
2. [Curadoria fotográfica](docs/02_curadoria_fotografica.md)
3. [Design system](docs/03_design_system.md)
4. [Relatório de mudanças](docs/04_relatorio_de_mudancas.md)
5. [Pendências para o cliente](docs/05_pendencias.md)

## Prévia no GitHub Pages

A prévia publicada fica numa subpasta (`/clinica-baraldo-site/`) e não deve ser indexada. Gere-a com:

```bash
BASE=/clinica-baraldo-site PUBLIC_URL=https://rockandberg.github.io/clinica-baraldo-site OUT=dist-preview PREVIEW=1 node tools/build.mjs
```

`BASE` prefixa os caminhos absolutos, `PUBLIC_URL` faz o link compartilhado (WhatsApp, redes) mostrar a foto da fachada a partir do endereço da prévia, e `PREVIEW` marca todas as páginas como `noindex, nofollow` e gera um `robots.txt` que bloqueia a indexação. O conteúdo de `dist-preview/` é publicado no branch `gh-pages`. O build de produção (`node tools/build.mjs`) não muda.
