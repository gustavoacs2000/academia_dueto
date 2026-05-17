# Dueto Academia

Site institucional em Next.js com exportação estática para Cloudflare Pages.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Build de produção

```bash
npm run lint
npm run build
```

O `next.config.ts` usa `output: "export"`, então o build gera a pasta `out`, que deve ser publicada no Cloudflare Pages.

Configuração recomendada no Cloudflare Pages:

- Root directory: `dueto-academia`
- Build command: `npm run build`
- Build output directory: `out`
- Node.js: 20 ou 22

## Envio do formulario de contato

O formulario da pagina `/contato` envia os dados diretamente para a API REST do EmailJS. Nao ha backend proprio para esse envio.

Crie um Email Service e um Email Template no painel do EmailJS. No template, use estas variaveis:

- `{{name}}`
- `{{phone}}`
- `{{email}}`
- `{{reply_to}}`
- `{{age}}`
- `{{course}}`
- `{{schedule}}`
- `{{message}}`
- `{{submitted_at}}`
- `{{page_url}}`

Configure o campo Reply-To do template como `{{reply_to}}`, para responder diretamente para quem preencheu o formulario.

Crie estas variaveis em Cloudflare Pages > Settings > Environment variables:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`: Service ID do EmailJS.
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`: Template ID do EmailJS.
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`: Public Key da conta EmailJS.

Depois de salvar as variaveis no Cloudflare, faca um novo deploy.

## Conteúdo e imagens

As imagens e textos são versionados no Git:

1. Comprima a imagem antes de adicionar ao projeto.
2. Salve em `public/images/dueto/...`.
3. Atualize a referência em `data/photo-library.json` ou diretamente no código.
4. Rode `npm run lint` e `npm run build`.
5. Faça commit e push para publicar pela Cloudflare Pages.

## SEO

Os arquivos `src/app/robots.ts` e `src/app/sitemap.ts` são gerados no build. O domínio canônico configurado é `https://duetoacademia.com.br`.
