# Paleta — Dra. Thaís

Paleta derivada da proposta de logo da marca: selo circular com gradiente
**teal → verde → laranja**, coração e pata brancos, sobre creme.
O laranja é acento; o teal é a cor base; o verde apoia a ideia de nutrição e
longevidade.

## Cores principais

| Token | Hex | Uso |
|---|---|---|
| primary | `#176B63` | títulos, botões, header, fundos escuros |
| primary-deep | `#0F514B` | contraste/hover |
| primary-bright | `#2A9D8F` | teal do gradiente e detalhes |
| primary-muted | `#145E57` | eyebrows e textos de apoio |
| primary-soft | `#4FB3A4` | links e ícones secundários |
| primary-light | `#E1F2EE` | fundos suaves |
| primary-chip | `#CFE9E3` | chips e bordas |
| accent | `#E9A23B` | laranja do gradiente, estrelas e detalhes |
| accent-deep | `#B87A1F` | laranja escuro |
| accent-light | `#FBE8CC` | fundo de revisão e cards |
| accent-lighter | `#FDF3E3` | detalhes claros |
| cream | `#FBF6EE` | fundo geral |
| cream-2 | `#F5EEE2` | seções alternadas |
| sand | `#E8E0D2` | bordas e fundos |
| sand-deep | `#D8CBB8` | bordas e linhas |
| ink | `#1E3A3A` | texto principal |
| ink-2 | `#2A4A4A` | texto secundário |
| ink-3 | `#365A5A` | texto terciário |
| ink-4 | `#426A6A` | texto suave |
| gold | `#E9A23B` | estrelas e detalhes |
| moss | `#7FB069` | verde do gradiente e apoio |
| moss-light | `#EAF3E2` | fundo verde claro |
| moss-mid | `#5F8F4E` | hover verde |
| moss-chip | `#D9EBCE` | chip verde |

## Variáveis CSS

O CSS mantém os nomes históricos dos tokens para não quebrar componentes.
Os valores é que foram trocados para a paleta da Dra. Thaís:

| Variável | Equivale a | Hex |
|---|---|---|
| `--wine` | primary | `#176B63` |
| `--wine-deep` | primary-deep | `#0F514B` |
| `--wine-bright` | primary-bright | `#2A9D8F` |
| `--wine-muted` | primary-muted | `#145E57` |
| `--wine-soft` | primary-soft | `#4FB3A4` |
| `--peach` | accent-light | `#FBE8CC` |
| `--peach-light` | accent-lighter | `#FDF3E3` |
| `--gold` | accent | `#E9A23B` |
| `--moss` | verde de apoio | `#7FB069` |
| `--moss-light` | verde claro | `#EAF3E2` |
| `--moss-mid` | verde médio | `#5F8F4E` |
| `--moss-chip` | chip verde | `#D9EBCE` |

## Proporção de uso

**60% creme/branco · 30% teal · 10% laranja/verde.**
O teal estrutura a marca; o laranja é acento; o verde apoia nutrição e
longevidade. Evite laranja em textos pequenos.

## Contraste

- `#176B63` sobre `#FBF6EE` ≈ 5,9:1 — bom para texto normal.
- `#1E3A3A` sobre `#FBF6EE` ≈ 11,3:1 — ótimo.
- `#FBF6EE`/`#FFFFFF` sobre `#176B63` ≈ 6,3:1 — ótimo.
- `#E9A23B` sobre `#FBF6EE` ≈ 2,0:1 — **só** em textos grandes, ícones e
  detalhes; para texto pequeno use `#B87A1F` ou o teal.
- `#7FB069` sobre `#FBF6EE` ≈ 2,4:1 — **só** em detalhes/ícones; não use em
  texto pequeno.

## Fotos e fundos

As fotos do hero têm fundo rosa/vermelho. Para suavizar sem introduzir rosa na
paleta principal, use `--accent-light` (`#FBE8CC`) e `--sand` (`#E8E0D2`) atrás
de fotos e cards. O rosa não é cor da marca.

## Observações

- O logo é uma **proposta** e precisa de aprovação da cliente.
- Não incluir CRMV no logo nem no site até a cliente informar o número.
- Cores semânticas de WhatsApp, erro e aviso permanecem fora da paleta de marca.