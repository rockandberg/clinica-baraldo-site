# 05 — Pendências de validação (cliente)

Itens que **não foram inventados** e precisam de confirmação ou material da clínica antes da publicação.
Cada item indica onde está no site e o que fazer.

## A. Bloqueiam a publicação

| # | Pendência | Onde | Ação |
|---|---|---|---|
| A1 | **Números da home**: "+500 pacientes tratados com imunoterapia" e "10+ exames de última geração" | Home → números | Confirmar se os números são verificáveis (exigência CFM 2.336/2023). Se não forem, trocar por fatos (ex.: "Exames realizados na própria clínica") |
| A2 | **"Referência em otorrinolaringologia"** (hero e bio do Dr. Marcos) | Home, Corpo clínico | Termo do debrief; confirmar se a clínica aceita mantê-lo (adjetivos superlativos podem ser questionados pelo CRM) |
| A3 | **Depoimentos**: autorização dos pacientes, origem (Google?) e fotos dos autores | Home, Imunoterapia | Enviar fotos e autorizações. Sem fotos, permanecem as iniciais. Avaliar a conformidade com a Resolução CFM 2.336/2023 |
| A4 | **Diretor técnico médico** (nome + CRM) | Rodapé | Informar; a resolução do CFM exige essa informação na publicidade de estabelecimentos |
| A5 | **Acesso à hospedagem e ao domínio** (`clinicabaraldo.com.br`) | Publicação | Enviar acessos ou contato do provedor |

## B. Dados a confirmar

| # | Pendência | Onde | Situação atual |
|---|---|---|---|
| B1 | Horários de atendimento | Topo, Contato, dados estruturados | "Seg a sex 8h–18h · Sáb 8h–12h", copiados do site anterior |
| B2 | E-mail `contato@clinicabaraldo.com.br` | Contato, rodapé | Copiado do site anterior; confirmar se está ativo |
| B3 | WhatsApp no número fixo (17) 3233-8133 | Todo o site | Confirmar que o fixo é WhatsApp Business |
| B4 | CEP da nova sede | `site.json → postalCode` | Vazio; preencher para SEO local |
| B5 | Links `tel:+556521288000` e `wa.me/556521288000` (DDD 65) no arquivo `.pages` do debrief | — | Parecem restos de modelo; **não usados**. Confirmar |
| B6 | Lista de convênios (Unimed, Bensaúde, Austa Clínicas, Cabesp, SPB) | Convênios | Grafia oficial e se há outros |
| B7 | Fotobiomodulação e laserterapia | Exames | Debrief cita só o nome; enviar uma descrição curta se desejado |
| B8 | "Uma mesma família de especialistas" | Home → família | Confirmar se a frase é adequada para os três médicos |
| B9 | Frase da parede "Menos receita, Mais resultado." | Foto do topo de Imunoterapia | Faz parte da decoração real; confirmar se a clínica quer exibi-la (pode ser lida como promessa de resultado) |

## C. Material a enviar

| # | Item | Uso |
|---|---|---|
| C1 | Foto da Drª Fernanda na nova sede | Corpo clínico (hoje só retratos da sede anterior) |
| C2 | Retratos novos dos três médicos na nova sede (opcional) | Uniformizar com as fotos de ambiente |
| C3 | ID do Google Analytics 4 ("PIX GOOGLE ANALYTICS") | `site.json → ga4`; o script é inserido automaticamente |
| C4 | Brief SEO do Guilherme (a receber) | Ajustar títulos e descrições das páginas |
| C5 | Perfil Google Business (criar/completar) | Avaliações, mapa e link "Como chegar"; avaliações reais podem substituir os depoimentos |
| C6 | Padrão de nomes das fotos ("Fotos naming") | Para o Google Business e o acervo |
| C7 | Aviso de privacidade (LGPD) | O formulário não grava dados (abre o WhatsApp), mas o mapa do Google e o GA4 usam cookies; recomenda-se uma página de privacidade |

## D. Decisões tomadas sem consulta (podem ser revistas)

- Nenhuma imagem de banco nem IA generativa; Higgsfield não utilizada.
- Seção "Especialidades" detalhada item por item (o debrief deixou em aberto "item por item ou genérica").
- Listas "Também tratamos" reaproveitadas do site anterior, sem a menção "imunoterapia potencialmente curativa".
- Rótulo do menu "Exames" (título completo "Exames e procedimentos" na página) para caber no cabeçalho.
- Item "Início" oculto no menu entre 1241 e 1380 px de largura (o logotipo leva à página inicial).
