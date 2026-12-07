# 01 — Auditoria e inventário

Data: 07/12/2026. Ordem de prioridade aplicada em todas as decisões:
**debrief › conteúdo e identidade do site anterior › direção de web design (Enumera) › fotos novas › repertório próprio**.

## 1. Fontes analisadas

| Pasta | Conteúdo | Uso |
|---|---|---|
| `debrief/01/SITE DA CLINICA BARALDO` (.docx / .pages) | Ajustes da home, topo, números, médicos, tópicos, imunoterapia, depoimentos, contato, notas administrativas | Fonte principal da home e da arquitetura |
| `debrief/01/CONTEUDO DO SITE…` (.docx / .pages) | Textos de Nossa história, Exames, Cirurgias, Imunoterapia, Rinite, Prick Test, Convênios | Textos das páginas internas (reescrita editorial mínima) |
| `Website Clinica Baraldo/` (v16 → v22) | Primeira versão: SPA em um único HTML, paleta, fontes, depoimentos, listas "Tratamos" | Identidade (cores, fontes), depoimentos, listas por área |
| `fotos_site/03_fotos_novas` | 28 fotos da nova sede (Canon + iPhone) | Fotografia principal |
| `fotos_site/01_corpo_clinico` | Retratos dos médicos (sede anterior) | Retratos do corpo clínico |
| `fotos_site/02_especialidades`, `conteudo_para_site/` | Banco de imagens genéricas | **Não utilizadas** (ver curadoria) |
| `3d_clinica_baraldo/` | Renders 3D | Não utilizados: as fotos reais da sede já existem |
| `design_system_enumera/` | Estilo extraído de enumeramolecular.com | Sistema de composição (não a paleta) |

## 2. Diagnóstico do site anterior

**O que se preserva**
- Paleta institucional (chocolate, areia, ovelha, mel) — reproduzida em HEX exato.
- Tipografia: Cormorant Garamond (títulos) e Montserrat (texto) — mantidas.
- Tom acolhedor, foco em família/gerações, depoimentos reais.
- Telefone, WhatsApp e e-mail.

**Problemas encontrados**
- SPA com navegação por JavaScript (`goTo()`): as páginas internas não têm URL própria → indexação fraca, sem compartilhamento de link, sem botão "voltar".
- Dados desatualizados: "37 anos" (agora 42), endereço antigo (Rua Dr. Raul Silva, 783), logotipo antigo na página de agendamento.
- Hero com foto + frase, pouco memorável; especialidades em cards genéricos com imagens de banco.
- Afirmações sensíveis para publicidade médica: "imunoterapia com potencial curativo", "Imunoterapia cura", "OMS … potencial curativo".
- WhatsApp sem destaque no mobile; endereço pouco legível; sem mapa.
- Sem dados estruturados, sem Open Graph, imagens JPEG pesadas sem `srcset`.

## 3. Conflitos resolvidos

| Tema | Site anterior | Debrief | Decisão |
|---|---|---|---|
| Endereço | Rua Dr. Raul Silva, 783 | Rua Jair Martins Mil Homens, 97 – Nova Redentora | Debrief (nova sede, confirmada pelas fotos da fachada) |
| Tempo de clínica | 37 anos | 42 anos | Debrief |
| Bio Dr. Marcos | "mais de três décadas" | "mais de quatro décadas" | Debrief |
| Bio Dr. Matheus / Drª Fernanda | Textos antigos | Textos novos | Debrief |
| Seção "Especialidades" na home | Cards Ouvido/Nariz/Garganta | "Tirar" → 6 tópicos | Debrief |
| "Como funciona" (imunoterapia) | — | "Imunoterapia alérgeno-específica" | Debrief (menu e título da página) |
| Ressonância magnética | Listada em exames | "Diagnóstico por imagem – não faz" | Removida |
| Rótulo "Diagnóstico" | Presente | "Retirar" | Removido |

## 4. Arquitetura da informação (nova)

```
Início
Sobre ▾            Nossa história · Corpo clínico
Especialidades     6 temas do debrief + "Também tratamos" por área
Exames             Ouvido · Nariz · Garganta · Fotobiomodulação e laserterapia
Cirurgias          Ouvido · Nariz · Garganta + nota de segurança
Imunoterapia ▾     Imunoterapia alérgeno-específica · Rinite alérgica (FAQ) · Prick Test
Convênios
Contato            Canais · mensagem via WhatsApp · como chegar (mapa)
```

Cada página tem URL própria, título e descrição SEO, breadcrumb e CTA de contato.
Home segue a sequência do debrief: topo com endereço/telefone/WhatsApp → hero → endereço + Waze → família → números → "Quem cuida de você" (3 médicos) → 6 tópicos → imunoterapia → o espaço → depoimentos → como chegar.
