# Dra. Thaís Maria — Médica Veterinária

Site institucional da **Dra. Thaís Maria**, médica veterinária com atendimento
domiciliar para animais de companhia em **Brumado - BA**. A comunicação gira em
torno de longevidade animal, nutrição integrativa e do **Protocolo Pet 360**.
Construído para ser publicado como **um único `index.html`** dentro de um bloco
“Incorporar código” do Google Sites, com assets servidos pelo jsDelivr a partir
de uma tag imutável.

## Conteúdo

- Marca: **Dra. Thaís** · Pessoa: **Dra. Thaís Maria** · Médica Veterinária
- CRMV: **não informado** — não exibido no site (pendência prioritária)
- WhatsApp: **(77) 9966-8224** (`557799668224`, número de 8 dígitos)
- Instagram: [@drathais.maria](https://www.instagram.com/drathais.maria)
- Atendimento: **Brumado - BA**, domiciliar e com hora marcada
- Animais: **animais de companhia**
- Experiência: **10 anos de veterinária**
- Formação em destaque: **pós-graduanda em Nutrição Veterinária Integrativa**
- Protocolo: **Protocolo Pet 360** — acompanhamento de longevidade; detalhes
  apresentados na consulta
- Serviços: atendimento domiciliar, Protocolo Pet 360, nutrição integrativa e
  acompanhamento
- Vídeos: **1 vídeo + 1 card de CTA**, na seção “Dicas em vídeo”

Os dados de contato ficam em [`src/js/site-config.js`](src/js/site-config.js).
E-mail, Facebook, depoimentos, preços, bairros e promessas do Protocolo Pet 360
**não** foram informados e por isso não aparecem no site — não invente esses
dados.

> O número `557799668224` foi validado no `wa.me`: o link abre o envio para
> esse telefone. Confirmar com a cliente antes de publicar.

## Paleta

Teal `#176B63`, laranja `#E9A23B`, verde `#7FB069` e creme `#FBF6EE`, com
variações em [`PALETA.md`](PALETA.md). A paleta foi aplicada em tokens, CSS,
HTML, JS e ilustrações SVG. O laranja é acento (textos grandes/ícones); o teal é
a base.

## Animações e movimento

- Reveals ao rolar (`data-reveal`: `up`, `fade`, `scale`, `left`, `right`) com
  stagger por grupo (`data-reveal-group`).
- Typing do hero, marquee da galeria e intro de carregamento.
- Barra de progresso do scroll, destaque do item ativo no menu, hover com
  elevação, brilho nos botões, zoom suave nas fotos e pulso do WhatsApp.
- **Mobile recebe as animações** (não há corte por largura de tela).
- `prefers-reduced-motion: reduce` desliga reveals, floats, pulsos e hovers de
  movimento; todas as animações usam `transform`/`opacity`.
- Economia de dados / 2G (`is-lite`) desliga marquee, reveals e efeitos
  infinitos para poupar bateria e dados.
- Há apenas **1 vídeo**; a regra que pausa outros players continua no código,
  mas não há segundo vídeo para pausar.

## Estrutura

```
assets/
  img/art/          ilustrações SVG recoloridas (casa, consulta, vacina, cão, gato, exame, jardim)
  img/brand/        logo-thais-mark.svg (header) e logo-thais-full.png (rodapé)
  img/client/       thais-hero.jpg (720×820) e thais-sobre.jpg (1080×1350)
  img/gallery/      thais-01.jpg … thais-04.jpg (800×1000)
  img/social/       og-thais.png (1200×630)
  img/video/        video-01-poster.jpg
  img/favicon.png   favicon
  video/            video-01.mp4 (H.264/AAC, 720×1280)
  fonts/            WOFF2 de texto + lucide.woff2
src/
  index.html        fonte editável (inclui o <style data-vc-boot>)
  css/              tokens, base, layout, components, illustrations, booking, motion, lucide, app
  js/               site-config, main, booking, motion, app
dist/
  index.html        completo, CSS/JS inline, assets absolutos no jsDelivr
  index-external.html  alternativa com app.css/app.js + SRI
  app.css / app.js  usados só pela variante external
  embed.html        loader (~2 KB) para o campo do Google Sites
  manifest.json     inventário legível por máquina
  manifest.md       tabela arquivo → URL → tipo → tamanho
  preview.html      QA local (ignorado pelo Git)
_tools/
  build.mjs         build/inline/rewrite CDN/SRI/manifest/asserts
```

Regras de nome: minúsculas, sem espaço/acento, `[a-z0-9-]`.

## Build

Pré-requisito: Node.js 18+.

```powershell
# QA local (gera dist/preview.html com caminhos ../assets)
node _tools/build.mjs --local

# Build de produção apontando para a tag que será publicada
node _tools/build.mjs --owner=MLCodeSolutions --repo=thais-maria-vet --tag=v1.0.0
```

O build:

- valida se todo asset referenciado existe (crie `dist/` antes, se necessário);
- embute os CSS e JS na `dist/index.html`;
- reescreve `../assets/` e `url("../../assets/...")` para o jsDelivr com a tag/commit;
- remove comentários de CSS/HTML;
- falha se encontrar `@main`, `raw.githubusercontent.com`, `javascript:`, `innerHTML`
  ou caminho relativo de asset;
- gera `dist/index-external.html` com `integrity="sha384-..."` e
  `crossorigin="anonymous"`;
- gera `dist/embed.html`, `dist/manifest.json` e `dist/manifest.md`.

O teste local pode ser servido com `python -m http.server 8765` na raiz e
`http://localhost:8765/dist/preview.html`.

## Publicação no GitHub

Pré-requisitos: repositório **público** (o jsDelivr só serve repositórios
públicos) e um token com permissão de `repo`, usado apenas em variável de
ambiente/one-shot. Nunca cole o token no chat, em arquivos ou no remote do git.

Repositório previsto: `MLCodeSolutions/thais-maria-vet`, tag `v1.0.0`.

Fluxo (o build aponta para a tag que será criada no commit seguinte, para que a
tag contenha o `dist/` final):

```powershell
# 1) Commit A — fonte, assets e config
git add .
git commit -m "feat: site da Dra. Thaís Maria"
git push origin main

# 2) Build de produção apontando para a TAG NOVA (ex.: v1.0.0)
node _tools/build.mjs --owner=MLCodeSolutions --repo=thais-maria-vet --tag=v1.0.0

# 3) Commit B — dist/
git add dist
git commit -m "build: dist para Google Sites (v1.0.0)"
git push origin main

# 4) Tag imutável no commit que já contém o dist
git tag -a v1.0.0 -m "v1.0.0"
git push origin v1.0.0
```

- O `dist/` é **commitado**.
- A tag é criada **depois** do commit do `dist`, então a própria tag contém a
  página e os assets finais.
- Nunca use `--tag=<commit>` de um commit que ainda não tem `dist/`: o loader
  apontaria para uma página inexistente naquele commit.
- Qualquer alteração exige **nova tag** (`v1.0.1`, ...). Nunca mover, apagar ou
  reutilizar uma tag já publicada.
- Pause o OneDrive durante commits/push para evitar locks.

## Google Sites — passo a passo

1. Abra `sites.google.com` no editor e crie/abra a página que receberá o site.
2. Na engrenagem da página, use **“Ocultar título da página”** (se existir).
3. Em **Tema**, escolha o cabeçalho mínimo/sem banner e remova logo. Oculte a
   navegação nativa.
4. **Inserir → Incorporar → aba “Incorporar código”**.
   - **Recomendado:** cole `dist/embed.html` (~2 KB). Ele mostra a marca
     enquanto busca a página e depois carrega o site completo.
   - **Alternativa:** cole `dist/index.html` (~217 KB inline) se o campo aceitar.
5. Selecione o bloco e arraste as alças até as quatro bordas; estique a altura
   ao máximo.
6. Apague todos os outros blocos/seções: a página deve conter **somente** o
   embed, para não criar rolagem dupla.
7. **Publicar → “Qualquer pessoa”** e abra a URL publicada (não valide só no
   editor).
8. Teste em **Chrome desktop, Safari iOS e Chrome Android reais**: header
   grudado, menu mobile, WhatsApp, voltar ao topo, âncoras, lightbox, formulário
   de agendamento, player do vídeo e preloader.
9. Se o campo do Sites recusar `dist/index.html`, use `dist/embed.html`.
10. Verifique **todos** os assets no jsDelivr (index + fontes + fotos + SVGs +
    OG + favicon + vídeo). Se algum 404 persistir após purge, crie `v1.0.1`,
    rebuildar `dist`/`embed` e repita.

### Limitações do Sites

- O Sites pode manter header/nav/footer conforme o tema; “sem nada nativo” é uma
  meta, não uma garantia.
- A largura do embed é limitada pela área de conteúdo no desktop; pode haver
  margem no mobile.
- A altura do bloco é fixa em px; em telas curtas pode ocorrer rolagem externa +
  interna.
- `title`, meta, OG, canonical e JSON-LD não contam para SEO dentro do embed.
- Analytics está desligado por padrão.

## Segurança

- `.env`, `Fotos/`, `Logo/`, `videos/`, `INFORMAÇÕES.txt`, `INFORMACOES.txt` e
  os `.docx` são locais e **não** entram no repositório (ver `.gitignore`).
- Sem `@main` e sem `raw.githubusercontent.com` (asserts do build).
- Links externos com `rel="noopener noreferrer"`; URLs de config passam por
  `safeUrl()` (somente `http(s)`).
- Sem backend, e-commerce, carrinho, login ou agendamento real: o wizard é mock
  e o envio final é um link `wa.me`.

## Pendências / observações

- **CRMV não informado (prioridade).** O site não exibe CRMV. Confirmar o número
  e a jurisdição antes de publicar, por causa das regras de publicidade
  veterinária. Não inventar.
- **Logo novo/provisório.** O selo (coração + pata + folha) e o lockup
  “Dra. Thaís / LONGEVIDADE ANIMAL / PROTOCOLO PET 360” são uma proposta e
  precisam de aprovação da cliente.
- **Número de 8 dígitos.** `557799668224` / `(77) 9966-8224` foi validado no
  `wa.me`; confirmar com a cliente antes de publicar.
- **Escopo do Protocolo Pet 360.** Descrito de forma genérica como
  “acompanhamento de longevidade; detalhes na consulta”. Validar com a cliente
  o que pode ser prometido e o que não pode.
- **1 vídeo.** Título e legenda neutros (“Um pouco do dia a dia”, “Cuidado de
  perto”); revisar/assistir com a cliente antes de publicar.
- **Sem e-mail, Facebook, preços e depoimentos.** Não foram informados; não
  criar.
- **Fotos.** Hero, Sobre e 4 fotos de galeria já tratadas. Se a cliente enviar
  novas, substituir mantendo as proporções.
- **OneDrive + git.** Pode haver locks; pause a sincronização durante
  commits/push.