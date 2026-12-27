<div align="center">

# AnimeCaos: site

Site oficial do [AnimeCaos](https://github.com/henriqqw/AnimeCaos), app grátis e de código aberto para assistir animes e ler mangás no Windows, no Linux e no Android.

**[animecaos.xyz](https://animecaos.xyz)** · [em inglês](https://animecaos.xyz/en)

[![CI](https://github.com/henriqqw/animecaos_front/actions/workflows/ci.yml/badge.svg)](https://github.com/henriqqw/animecaos_front/actions/workflows/ci.yml)
[![Site no ar](https://github.com/henriqqw/animecaos_front/actions/workflows/live.yml/badge.svg)](https://github.com/henriqqw/animecaos_front/actions/workflows/live.yml)

<img src="docs/screenshots/desktop-home.jpg" alt="Página inicial no computador" width="820">

</div>

## Telas

### Computador

| Telas do app | Pergunte à mascote |
| --- | --- |
| <img src="docs/screenshots/desktop-home-telas.jpg" alt="Carrossel com as telas do app"> | <img src="docs/screenshots/desktop-home-perguntas.jpg" alt="Menu de perguntas em estilo de jogo antigo"> |
| **Sobre** | **Como usar** |
| <img src="docs/screenshots/desktop-sobre.jpg" alt="Página Sobre, com o app como caixa de jogo"> | <img src="docs/screenshots/desktop-como-usar.jpg" alt="Página Como usar"> |
| **Download** | **Contato** |
| <img src="docs/screenshots/desktop-download.jpg" alt="Página de download"> | <img src="docs/screenshots/desktop-contato.jpg" alt="Página de contato"> |

### Celular

| Início | Telas do app | Perguntas | Sobre |
| --- | --- | --- | --- |
| <img src="docs/screenshots/mobile-home.jpg" alt="Início no celular"> | <img src="docs/screenshots/mobile-home-telas.jpg" alt="Telas do app no celular"> | <img src="docs/screenshots/mobile-home-perguntas.jpg" alt="Perguntas no celular"> | <img src="docs/screenshots/mobile-sobre.jpg" alt="Sobre no celular"> |

| Como usar | Download | Contato |
| --- | --- | --- |
| <img src="docs/screenshots/mobile-como-usar.jpg" alt="Como usar no celular" width="260"> | <img src="docs/screenshots/mobile-download.jpg" alt="Download no celular" width="260"> | <img src="docs/screenshots/mobile-contato.jpg" alt="Contato no celular" width="260"> |

As fotos são tiradas por um script: `npm run screenshots`.

## O que o site faz

- **Cinco páginas em português e inglês:** início, sobre, como usar, download e contato. O português fica na raiz e o inglês em `/en`.
- **Sempre a versão certa:** a versão, o tamanho e os links de download vêm da última release do app no GitHub, consultada a cada 5 minutos.
- **Botão certo para cada aparelho:** celulares recebem o APK como download principal, computadores o instalador do Windows.
- **Redes sociais:** o perfil do Instagram aparece ao vivo. Os posts do X vêm de uma lista no código ou, com uma chave da API, são buscados a cada 6 horas.
- **SEO:** sitemap, `hreflang`, dados estruturados e imagem de compartilhamento em cada idioma.

## Tecnologias

Next.js 16 (App Router, páginas estáticas), React 19, TypeScript, CSS puro e `next-intl`. Hospedagem na Vercel e estatísticas de visita no Umami.

## Rodando

Precisa do Node.js 24.

```bash
cd frontpage
npm install
npm run dev
```

O site abre em `http://localhost:3000`.

### Variáveis de ambiente

Todas são opcionais e só o servidor as lê. O modelo está em [`frontpage/.env.example`](frontpage/.env.example).

| Variável | Para que serve |
| --- | --- |
| `GITHUB_TOKEN` | Aumenta o limite de consultas à API do GitHub de 60 para 5.000 por hora. |
| `X_BEARER_TOKEN` | Busca os posts novos do X. Sem ela, vale a lista em `src/lib/social/x.ts`. |

## Qualidade

Cada mudança na `main` e cada pull request passam por [`ci.yml`](.github/workflows/ci.yml). Depois de cada deploy, e toda segunda-feira, [`live.yml`](.github/workflows/live.yml) mede o site publicado. As notas ficam no resumo de cada execução, na aba Actions.

| Comando (em `frontpage/`) | O que confere |
| --- | --- |
| `npm run lint` e `npm run types` | Código e tipos. |
| `npm run build` | Gera o site. É necessário antes dos comandos abaixo. |
| `npm test` | O caminho do visitante, acessibilidade (WCAG 2.2 AA), SEO, links, cabeçalhos de segurança e larguras de 320 a 2560 px, em Chrome, Firefox, Safari (WebKit), Android e iPhone. |
| `npm run lighthouse` | Lighthouse em todas as páginas. Vale a mediana de três medições: pelo menos 90 em desempenho e 100 em acessibilidade, boas práticas e SEO. |
| `npm run validate` | HTML, com o validador do W3C. Precisa do Java. |

Na primeira vez, os testes precisam dos navegadores: `npx playwright install`. Para o Lighthouse e o validador, deixe o site rodando com `npm run start -- -p 4340` ou passe um endereço, como `npm run lighthouse -- https://animecaos.xyz`.

## Estrutura

```text
.github/workflows/   automação: CI e medição do site publicado
docs/screenshots/    fotos deste README
frontpage/           o site
  src/app/           rotas: (pt) na raiz, [locale] para /en, api/ para os downloads
  src/components/    layout/, sections/ (partes das páginas) e ui/ (peças reutilizáveis)
  src/lib/           versão do app, SEO, idiomas e redes sociais
  src/messages/      textos em português e inglês
  tests/             testes de ponta a ponta
  scripts/           Lighthouse, validação de HTML, segurança e fotos
archive/             painel de estatísticas antigo, fora de uso
```
