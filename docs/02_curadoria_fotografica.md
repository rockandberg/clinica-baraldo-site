# 02 — Curadoria e tratamento fotográfico

## Princípios

- **Somente fotos reais** da clínica e da equipe. As imagens de banco (`02_especialidades`, `conteudo_para_site`) e os renders 3D não foram usados: o debrief pede a troca das fotos e a nova sede está bem documentada.
- **Nenhuma alteração da realidade**: sem retoque de rosto ou corpo, sem remoção/adição de objetos, sem IA generativa. A Higgsfield **não foi usada**: não traria ganho real e criaria risco de alterar pessoas ou ambientes.
- Tratamento clássico e reversível (script `tools/process_images.py`, Pillow): recorte por proporção em torno de um ponto focal, balanço de branco, curva de tons, compressão de altas luzes, contraste e saturação moderados.
- Retratos dos médicos **clareados**, como pede o debrief ("clarear a foto e deixar grande").
- Os originais em `fotos_site/` permanecem intactos.

## Predefinições de tratamento

| Preset | Uso | Ajuste (exposição · contraste · saturação · gama · altas luzes) |
|---|---|---|
| `arch` | Fachada, jardim | +2 % · +5 % · −10 % · 0,98 · compressão 10 %; leve aquecimento |
| `interior` | Recepção, consultórios | +4 % · +3 % · −12 % · 0,96 (abre sombras) · 12 %; leve aquecimento |
| `iphone` | Fotos de iPhone | 0 · +2 % · −20 % (corrige a saturação do celular) · 1,0 · 16 % |
| `people` | Consulta, exame, médicos na sede | +4 % · +3 % · −8 % · 0,95 · 10 %; pele natural |
| `portrait_lift` | Retratos do corpo clínico | +10 % · 0 · −8 % · 0,82 (clareia meios-tons) · 12 % — pedido do debrief |

O "leve aquecimento" (canal azul −2,5 % a −3,5 %) unifica as fotos de câmeras diferentes no tom areia da marca, sem mudar cores de objetos.

## Exportação

- WebP (qualidade 78, método 6) em 2 a 4 larguras por imagem (800 → 2560 px), com `srcset`/`sizes` e `loading="lazy"` (exceto a imagem principal de cada página).
- `og-clinica-baraldo-2026.jpg` (1200 × 630) para compartilhamento.
- Total: 82 arquivos, ~11 MB no repositório; a home carrega cerca de 29 arquivos de imagem, cada um na largura adequada à tela.

## Papel de cada imagem

| Nome no site | Original | Proporção | Onde aparece |
|---|---|---|---|
| fachada-hero | CANON_0788 | 16:10 | Hero da home (desktop, foto inteira encaixada no bloco chocolate, sem escurecimento) e faixa de foto do topo de Contato |
| fachada-esquina | CANON_0788 | 3:2 | Hero da home e Contato no celular; bloco "Tradição que evolui" em Nossa história |
| fachada-lateral | CANON_0791 | 3:2 | Nossa história (topo, desktop) |
| entrada-b | CANON_0777 | 4:5 | Nossa história (topo, mobile) |
| logo-parede | CANON_0781 | 4:5 | Home "O espaço", Nossa história |
| recepcao | CANON_0801 | 3:2 | Home "O espaço", CTA final |
| luminarias | CANON_0783 | 4:5 | Home "O espaço" |
| jardim | CANON_0794 | 4:5 | Home "O espaço" |
| espera-jardim-w | CANON_0782 | 3:2 | CTA da página Rinite |
| corredor | IPHONE_8001 | 4:5 | CTA do Prick Test, página 404 |
| sala-exame / -v | CANON_0851 | 3:2 / 4:5 | Home "O espaço", topo de Exames |
| consultorio-claro-v | IPHONE_7993 | 4:5 | Home "O espaço", FAQ Rinite |
| exame-nasal / -w | CANON_0872 | 4:5 / 3:2 | Home "Do que cuidamos", topo de Especialidades |
| consulta / -v | CANON_0864 | 3:2 / 4:5 | Home imunoterapia, CTA Imunoterapia |
| matheus-sofa | CANON_0899 | 3:2 | Topo de Imunoterapia (parede "Menos receita, Mais resultado.") |
| marcos-consultorio | CANON_0835 | 3:2 | Corpo clínico |
| matheus-mesa | CANON_0850 | 3:2 | Corpo clínico |
| familia | P2133957 | 4:3 | Home — bloco família (2º bloco, como pede o debrief) |
| dr-marcos | P2133912 | 4:5 | Home e Corpo clínico |
| dr-matheus | P2144199 | 4:5 | Home e Corpo clínico |
| dra-fernanda / -2 | P2144305 / P2144334 | 4:5 | Home e Corpo clínico |

**Reserva (tratadas, não usadas no layout atual):** fachada-hero-m (CANON_0793, 4:5, antigo hero), fachada-letreiro, fachada-nomes (placa com nomes e telefone), espera-jardim (4:5), consultorio-claro (3:2), matheus-jardim, dr-marcos-2, dr-matheus-2.

A CANON_0788 (fachada inteira na esquina, céu aberto) também gera a imagem de compartilhamento `og-clinica-baraldo-2026.jpg`.

## Observações

- Os retratos individuais foram feitos na sede anterior; as fotos de ambiente, na nova. A página Corpo clínico combina os dois (retrato + médico na nova sede) para Dr. Marcos e Dr. Matheus. **Não há foto da Drª Fernanda na nova sede** — ver pendências.
- Os depoimentos não têm fotos dos autores: o layout usa iniciais (padrão Google) até que as fotos e as autorizações sejam enviadas.
