# CurrículoJá

SaaS para criar currículo profissional em 2 minutos, com IA, PDF e pagamento via Mercado Pago.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- Supabase (schema incluso)
- OpenRouter (Google Gemini)
- Mercado Pago
- Deploy pronto para Vercel

## Rodar localmente

```bash
npm install
cp .env.example .env
npm run dev
```

Abra `http://localhost:5173`.

### Modo demo (sem chaves)

O app funciona **sem** configurar APIs:

1. Clique em **Criar meu currículo agora**
2. Use **Preencher demo**
3. Melhore com IA (modo local)
4. Pague com simulação Mercado Pago
5. Baixe o PDF

Cupons demo: `JA10`, `PRIMEIRO20`, `DEMO100`

Login demo: `ana.clara@email.com` / qualquer senha

## Variáveis (.env)

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_OPENROUTER_API_KEY=
VITE_MERCADOPAGO_PUBLIC_KEY=
```

## Configurar Supabase

1. Crie um projeto no Supabase
2. Rode o SQL em `supabase/migrations/202607230001_curriculoja_initial.sql`
3. Cole URL e anon key no `.env`

## Configurar OpenRouter

1. Crie chave em https://openrouter.ai
2. Use modelo Gemini (`google/gemini-2.0-flash-001`)
3. Cole em `VITE_OPENROUTER_API_KEY`

## Configurar Mercado Pago

1. Crie app em https://www.mercadopago.com.br/developers
2. Use a **Public Key** em `VITE_MERCADOPAGO_PUBLIC_KEY`
3. Em produção, crie preferência/pagamento no **backend** (Access Token nunca no frontend)

## Deploy na Vercel

```bash
npm i -g vercel
vercel
```

Ou conecte o repositório no dashboard da Vercel e defina as env vars do `.env.example`.

`vercel.json` já faz rewrite SPA para `index.html`.

## Rotas

| Rota | Função |
|------|--------|
| `/` | Landing |
| `/criar` | Cadastro + IA + modelos |
| `/pagamento/:id` | Checkout |
| `/sucesso/:id` | PDF + upsells |
| `/erro-pagamento/:id` | Falha |
| `/meus-curriculos` | Área do usuário |
| `/admin` | Dashboard |
| `/afiliados` | Programa de afiliados |
| `/entrar` | Login / cadastro / recuperar senha |

## Observação de segurança

Chaves `VITE_*` ficam no browser. Para produção real:

- OpenRouter e Mercado Pago Access Token devem ir para Edge Functions / API routes
- Use RLS forte no Supabase com `auth.uid()`
