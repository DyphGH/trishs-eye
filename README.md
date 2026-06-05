# Trish's Eye

Portfolio profissional da artista Trish — obras em acrílico organizadas por coleções, com suporte bilíngue (PT/EN).

## Estrutura

```
Trish/
├── index.html          # Página principal
├── css/styles.css      # Estilos
├── js/app.js           # Lógica da galeria, idiomas e contacto
├── assets/images/      # Imagens das obras e UI
└── index.original.html # Backup do ficheiro monolítico original
```

## Executar localmente

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Alternativa sem Node:

```bash
npx serve .
```

## Funcionalidades

- Splash screen com escolha de idioma (Português / English)
- Galeria por coleções: Marine, Golden Embers, Emerald Flow, Purple, Random
- Carrossel com vistas L / F / R de cada obra
- Modal de detalhe com pedido de informação ou recriação (obras vendidas)
- Formulário de contacto
- Design responsivo com menu mobile

## Otimização de imagens

As obras estão em **WebP** (qualidade 88) para carregamento rápido sem perda visível de qualidade.

```bash
npm run optimize:images
```

## Deploy

Site estático — pode ser publicado em Netlify, Vercel, GitHub Pages ou qualquer hosting de ficheiros estáticos.

Repositório GitHub: [github.com/DyphGH/trishs-eye](https://github.com/DyphGH/trishs-eye)

Para Netlify Forms, mantém o atributo `netlify` no formulário de contacto (se configurado no `index.html`).

## Licença

© Trish. Todas as imagens são propriedade da artista.
