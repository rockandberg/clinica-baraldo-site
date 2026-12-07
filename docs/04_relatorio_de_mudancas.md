# 04 — Relatório de mudanças (síntese)

## Estrutura e tecnologia
- SPA de arquivo único → **12 páginas estáticas** com URL própria (11 indexáveis + 404), breadcrumb e menu com estado ativo.
- Gerador próprio sem dependências (`tools/build.mjs`): parciais compartilhados, dados centralizados em `site.json`, `sitemap.xml` e `robots.txt` automáticos.
- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `details`), um único `h1` por página, hierarquia de títulos verificada.
- SEO: título e descrição por página (≤ 160 caracteres), canonical, Open Graph + imagem 1200×630, dados estruturados `MedicalClinic` (todas), `Physician` (corpo clínico), `FAQPage` (rinite), `MedicalWebPage` (imunoterapia, Prick Test).
- Desempenho: WebP responsivo com `srcset`, lazy loading, mapa do Google carregado só quando entra na tela, CSS 49 KB e JS 6,5 KB sem bibliotecas.
- Acessibilidade: contraste AA em todas as páginas, link "pular para o conteúdo", submenus e menu mobile operáveis por teclado, foco visível, `aria-current`, textos alternativos descritivos, `prefers-reduced-motion`.

## Conteúdo (conforme debrief)
- Topo: endereço, horário, telefone e WhatsApp maiores; logotipo e menu maiores.
- Hero: "Tradição que evolui no cuidado do ouvido, nariz e garganta." + texto dos 42 anos + "Fale com a gente" (WhatsApp verde e telefone, com ícones padrão).
- Selo "42 anos cuidando da saúde" sobre a foto; endereço e Waze logo abaixo.
- Família no 2º bloco, seguida dos números (42 · 3 · +500 · 10+).
- "Quem cuida de você": fotos clareadas, grandes, com texto ao lado e bios novas.
- Cards "Especialidades" removidos → 6 tópicos com descrição.
- Imunoterapia: "Tratamento imunoterapia", nova frase e nova foto; páginas Imunoterapia alérgeno-específica, Rinite alérgica (em FAQ) e Prick Test com os textos novos.
- Depoimentos mantidos na íntegra, em layout estilo Google, também na página de Imunoterapia.
- Contato: endereço legível, WhatsApp verde, localização por extenso, mapa, horários, bloco marrom.
- Nossa história (42 anos), Exames (sem "Diagnóstico", sem ressonância), Cirurgias (com nota de segurança), Convênios (5 + "Não vê seu convênio? Fale conosco" com WhatsApp).
- Endereço atualizado para a nova sede; logotipo novo em todas as páginas.

## Conformidade com publicidade médica (CFM)
- Removidas as promessas do site anterior ("cura", "potencial curativo").
- Linguagem condicional nos benefícios ("pode proporcionar", "quando bem indicada") e aviso "os resultados variam".
- CRM e RQE de cada médico na home, no corpo clínico e no rodapé.
- Nenhum depoimento, número ou credencial foi criado. Itens que dependem de validação estão listados em [05_pendencias.md](05_pendencias.md).

## Design
- Paleta e fontes institucionais preservadas; composição editorial inspirada no Enumera (moldura, blocos empilhados, títulos em dois tons, filetes, microrrótulos).
- Fotografia 100 % real, tratada com o mesmo padrão; nenhuma imagem de banco.
- Barra de contato fixa no mobile (Ligar · Como chegar · WhatsApp).

## QA realizado
- Links internos, âncoras, imagens e ids: 0 erro (script).
- Rolagem horizontal: 0 ocorrência em 12 páginas × 9 larguras (320, 375, 768, 1024, 1241, 1280, 1366, 1440, 1920 px).
- Contraste WCAG AA: 0 falha (verificação automática dos textos sobre fundos sólidos).
- Capturas revisadas em 1440 × 900 e 375 × 812.
- **Não testado:** dispositivos físicos iOS/Android, Safari e Firefox (apenas Chromium), envio real do formulário ao WhatsApp, Lighthouse em produção.

## Revisão — fachada CANON_0788 (07/12/2026)

- **Home:** o hero passou a usar a foto inteira da fachada na esquina (CANON_0788), encaixada no bloco chocolate abaixo do título, sem escurecimento e com leve parallax. O selo "42 anos" fica sobre o asfalto, sem cobrir o prédio. No celular entra o recorte 3:2 da mesma foto.
- **Contato:** a mesma fachada aparece em faixa larga (21:9) logo abaixo do título, para quem precisa reconhecer o prédio ao chegar.
- **Nossa história:** o bloco "Tradição que evolui" mostra a nova sede com essa foto.
- Verificação: nenhuma rolagem horizontal de 320 a 1440 px nas três páginas, e capturas revisadas em 1440 × 900 e 375 × 812.

## Ajustes (07/12/2026)

- Título do hero ("Tradição que evolui no cuidado do ouvido, nariz e garganta.") em Cormorant Garamond Light (300), mais fino que o peso 400 usado antes.
- Botão "voltar ao topo": círculo chocolate no canto inferior direito que aparece depois de rolar uma tela e volta suavemente ao início. Com movimento reduzido ativado, a volta é imediata. No celular ele fica acima da barra de contato fixa. Ao ser usado, o foco do teclado vai para o logotipo.
- Prévia do link no WhatsApp e nas redes: a imagem de compartilhamento (`og-clinica-baraldo-2026.jpg`, 1200 × 630, fachada CANON_0788) agora usa o endereço onde a build está no ar (variável `PUBLIC_URL`). Também foram incluídos `og:image:secure_url`, `og:image:type`, `og:image:alt` e `twitter:image`. No domínio oficial, o padrão continua `https://www.clinicabaraldo.com.br`.
- Corrigido: o `og:title` saía como `{{title}}` porque o build trocava só a primeira ocorrência. Agora o título aparece certo na prévia do WhatsApp.
- Prévia do WhatsApp sem foto: a imagem de compartilhamento foi regravada como JPEG baseline (não progressivo, formato que o WhatsApp não processa em algumas versões) e renomeada para `og-clinica-baraldo-2026.jpg`, para que nenhum cache reaproveite a versão anterior.
- Corrigido na build de prévia: o prefixo de subpasta inseria espaços no link do Google Fonts (`ital, wght@0, 300…`) e quebrava as fontes. Agora só o `srcset` é dividido por vírgulas.
