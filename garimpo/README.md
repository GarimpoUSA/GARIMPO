# 💎 Garimpo — Guia de Deploy

**Menos bagunça, mais desconto.**
Promoções personalizadas para brasileiros nos EUA.

---

## O que está nessa pasta

```
garimpo/
├── index.html          ← Página principal
├── manifest.json       ← Configuração do PWA (app instalável)
├── sw.js               ← Service Worker (offline + notificações push)
├── vercel.json         ← Configuração para deploy na Vercel
├── src/
│   ├── styles.css      ← Todo o design do app
│   └── app.js          ← Toda a lógica do app
└── public/
    ├── icon-192.png    ← Ícone do app (você vai adicionar)
    └── icon-512.png    ← Ícone do app grande (você vai adicionar)
```

---

## 🚀 Como colocar no ar (passo a passo)

### Passo 1 — Criar conta na Vercel (5 min)

1. Acesse **vercel.com**
2. Clique em "Sign Up"
3. Escolha "Continue with GitHub" (crie uma conta no GitHub se não tiver)
4. Pronto — conta criada, gratuita

### Passo 2 — Subir os arquivos (5 min)

**Opção A — Arrastar e soltar (mais fácil):**
1. Acesse **vercel.com/new**
2. Clique em "Deploy" → "Browse" ou arraste a pasta `garimpo` inteira
3. Clique em "Deploy"
4. Em ~1 minuto seu site estará no ar com um link do tipo `garimpo-xxx.vercel.app`

**Opção B — Via GitHub (recomendada para atualizações futuras):**
1. Crie um repositório no GitHub: github.com/new
2. Faça upload dos arquivos
3. Na Vercel: "Import Git Repository" → escolha o repositório
4. Qualquer mudança futura que você fizer no GitHub, o site atualiza automaticamente

### Passo 3 — Domínio personalizado (opcional, ~$12/ano)

1. Compre o domínio em **namecheap.com** (ex: garimpo.app, garimpodeals.com)
2. Na Vercel → seu projeto → "Domains"
3. Adicione seu domínio e siga as instruções de DNS
4. Em ~5 minutos o site estará em `seudominio.com`

---

## 🔔 Como ativar notificações push reais

O app já está configurado para notificações. Para funcionar de verdade:

1. Crie conta em **firebase.google.com** (gratuito)
2. Novo projeto → "Cloud Messaging" → copie a chave VAPID
3. No arquivo `src/app.js`, procure por `/* VAPID_KEY */` e substitua pela sua chave
4. Pronto — push notifications funcionando

---

## 💬 Como ativar WhatsApp

1. Crie conta em **twilio.com**
2. Ative o "WhatsApp Business API"
3. Copie o Account SID e Auth Token
4. No arquivo `src/app.js`, procure por `/* TWILIO_CONFIG */` e substitua com suas credenciais
5. Custo: ~$0.005 por mensagem enviada

---

## 🔗 Como adicionar links de afiliado reais

1. **Amazon Associates:** affiliate-program.amazon.com → cadastro → aprovação em 1-3 dias
2. **Impact (Walmart, Macy's, Bass Pro):** impact.com → cadastro → aprovação em 3-7 dias
3. **Rakuten Advertising:** rakutenadvertising.com → alternativa ao Impact

Depois de aprovado, você recebe uma chave de API para gerar links automaticamente.
No arquivo `src/app.js`, procure por `/* AFFILIATE_LINKS */` para integrar.

---

## 💳 Como cobrar a assinatura de $5/mês

1. Crie conta em **stripe.com** (aceita brasileiros com conta americana)
2. Crie um "Product" com preço de $5/mês (recorrente)
3. Copie o link de pagamento do Stripe
4. Substitua o botão "Assinar Pro" pelo link do Stripe
5. Stripe cobra 2.9% + $0.30 por transação — em $5, você recebe ~$4.56 líquido

---

## 📊 Custo mensal estimado

| Serviço          | Custo      |
|-----------------|------------|
| Vercel (hosting) | $0 (grátis)|
| Supabase (banco) | $0–25/mês  |
| Twilio WhatsApp  | ~$5/mês    |
| Domínio          | ~$1/mês    |
| **Total**        | **~$26/mês**|

Com 6 assinantes pagando $5 você já cobre tudo. ✅

---

## ❓ Dúvidas?

Qualquer erro que aparecer, copie a mensagem e leve para o Claude — ele resolve na hora.
