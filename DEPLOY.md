# 🌐 Guia de Deploy - Publicar na Internet

## 🚀 Opções de Deploy (Gratuitas)

### 1. Vercel (Recomendado - Mais Fácil) ⭐

**Por que Vercel?**
- ✅ Deploy automático do GitHub
- ✅ HTTPS gratuito
- ✅ CDN global
- ✅ Preview de cada commit
- ✅ Zero configuração

**Passo a Passo:**

1. **Criar conta no Vercel**
   - Acesse: https://vercel.com
   - Clique em "Sign Up"
   - Use sua conta do GitHub

2. **Conectar ao GitHub**
   ```bash
   # No terminal, dentro da pasta do projeto:
   git init
   git add .
   git commit -m "Initial commit"
   
   # Criar repositório no GitHub (seu usuário: gustatoinoinoinoin)
   # Depois execute:
   git remote add origin https://github.com/gustatoinoinoinoin/feedbackrh.git
   git branch -M main
   git push -u origin main
   ```

3. **Importar no Vercel**
   - Clique em "New Project"
   - Selecione o repositório "feedbackrh"
   - Clique em "Deploy"
   - Pronto! Seu site estará no ar em 1-2 minutos

4. **Acessar seu site**
   - URL será algo como: `feedbackrh.vercel.app`
   - Você pode customizar depois!

---

### 2. Netlify (Alternativa Excelente)

**Passo a Passo:**

1. **Criar conta**
   - Acesse: https://netlify.com
   - Faça login com GitHub

2. **Deploy via GitHub**
   - Click "Add new site" → "Import an existing project"
   - Selecione seu repositório
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy"

3. **URL Personalizada**
   - Site settings → Domain management
   - Mude de random.netlify.app para feedbackrh.netlify.app

---

### 3. GitHub Pages (Grátis, mas mais configuração)

**Passo 1: Instalar gh-pages**
```bash
npm install --save-dev gh-pages
```

**Passo 2: Adicionar ao package.json**
```json
{
  "homepage": "https://gustatoinoinoinoin.github.io/feedbackrh",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

**Passo 3: Atualizar vite.config.ts**
```typescript
export default defineConfig({
  base: '/feedbackrh/',
  // ... resto da config
})
```

**Passo 4: Deploy**
```bash
npm run deploy
```

**Passo 5: Configurar GitHub**
- Settings → Pages → Source: gh-pages branch
- Aguarde 5-10 minutos
- Acesse: https://gustatoinoinoinoin.github.io/feedbackrh

---

### 4. Railway (Para Backend + Frontend)

Se você migrar para MongoDB + Express:

1. **Criar conta**: https://railway.app
2. **New Project** → "Deploy from GitHub repo"
3. **Adicionar MongoDB**: Add service → Database → MongoDB
4. **Configurar variáveis**: 
   - MONGODB_URI (pega automaticamente)
   - JWT_SECRET
5. **Deploy**: Push para GitHub → Auto deploy

---

## 🔐 Variáveis de Ambiente

### Para Vercel/Netlify:

1. **Dashboard do projeto**
2. **Settings → Environment Variables**
3. **Adicionar**:
   ```
   VITE_SUPABASE_URL=https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave
   ```

### No Código:

Trocar:
```typescript
import { projectId, publicAnonKey } from "/utils/supabase/info";
```

Por:
```typescript
const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
const publicAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
```

---

## 🌍 Domínio Personalizado (Opcional)

### Comprar Domínio:
- **Registro.br** (para .com.br) - R$ 40/ano
- **Namecheap** (para .com) - $10/ano
- **Google Domains**

### Configurar no Vercel:
1. Settings → Domains
2. Add domain: `feedbackrh.com.br`
3. Adicionar registros DNS no provedor
4. Aguardar propagação (até 48h)

---

## ✅ Checklist Pré-Deploy

- [ ] Projeto funciona localmente (`npm run dev`)
- [ ] Build funciona sem erros (`npm run build`)
- [ ] Todas as variáveis de ambiente configuradas
- [ ] Credenciais sensíveis não estão no código
- [ ] .gitignore configurado corretamente
- [ ] README.md atualizado
- [ ] Código commitado no GitHub

---

## 🔧 Configuração Completa de Deploy com GitHub

### Passo 1: Preparar o Projeto

```bash
# Inicializar Git (se ainda não fez)
git init

# Adicionar todos os arquivos
git add .

# Primeiro commit
git commit -m "🚀 FeedbackRH - Sistema de Gestão de Feedbacks"
```

### Passo 2: Criar Repositório no GitHub

1. Acesse: https://github.com
2. Login com: **gustatoinoinoinoin**
3. Click no "+" → "New repository"
4. Configurar:
   - **Nome**: feedbackrh
   - **Descrição**: Sistema vibrante de gestão de feedbacks entre colaboradores
   - **Público** ou **Privado** (sua escolha)
   - **NÃO** marcar "Initialize with README" (já temos)
5. Click "Create repository"

### Passo 3: Conectar e Enviar

```bash
# Adicionar origin remoto
git remote add origin https://github.com/gustatoinoinoinoin/feedbackrh.git

# Renomear branch para main
git branch -M main

# Enviar para GitHub
git push -u origin main
```

### Passo 4: Deploy no Vercel

1. Acesse: https://vercel.com
2. Login com GitHub (usar conta gustatoinoinoinoin)
3. "New Project"
4. Import "gustatoinoinoinoin/feedbackrh"
5. Deploy!

**URL final**: `https://feedbackrh.vercel.app`

---

## 📊 Monitoramento

### Vercel Analytics (Grátis):
- Veja quantas pessoas acessam
- De onde vêm os visitantes
- Desempenho da página

### Google Analytics (Opcional):
1. Criar conta: https://analytics.google.com
2. Obter Tracking ID
3. Adicionar ao projeto:

```typescript
// src/lib/analytics.ts
export const GA_TRACKING_ID = 'G-XXXXXXXXXX';

// src/App.tsx
useEffect(() => {
  if (typeof window.gtag !== 'undefined') {
    window.gtag('config', GA_TRACKING_ID, {
      page_path: window.location.pathname,
    });
  }
}, []);
```

---

## 🚨 Problemas Comuns

### Build falha no Vercel
**Erro**: `npm ERR! code ERESOLVE`

**Solução**:
```bash
# Deletar node_modules e package-lock.json
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
git add .
git commit -m "fix: resolve dependencies"
git push
```

### Rotas não funcionam (404)
**Problema**: SPA routing

**Solução** (Vercel - criar `vercel.json`):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

**Solução** (Netlify - criar `netlify.toml`):
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Ambiente variables não funcionam
**Solução**: 
- Prefixe com `VITE_`
- Redeploye após adicionar
- Use `import.meta.env.VITE_VARIAVEL`

---

## 🎉 Seu Site Está no Ar!

Compartilhe com sua equipe:

```
🎉 Nosso novo sistema de feedbacks está no ar!

🔗 Acesse: https://feedbackrh.vercel.app

📝 Crie sua conta e comece a dar feedbacks!

💬 Qualquer dúvida, me chame!
```

---

## 📈 Próximos Passos

1. ✅ Site no ar
2. ✅ Compartilhar link com equipe
3. ✅ Coletar feedbacks sobre o sistema
4. ✅ Monitorar uso
5. ✅ Adicionar melhorias
6. ✅ Considerar domínio próprio
7. ✅ Backup regular do banco de dados

---

## 💡 Dicas de Segurança

- 🔒 Use HTTPS (já incluído no Vercel/Netlify)
- 🔑 Nunca commite senhas ou chaves API
- 🔐 Use variáveis de ambiente
- 👥 Limite permissões de usuários
- 📊 Monitore acessos suspeitos
- 💾 Faça backups regulares
- 🔄 Mantenha dependências atualizadas

---

**Parabéns! Seu sistema está profissional e publicado! 🎊**
