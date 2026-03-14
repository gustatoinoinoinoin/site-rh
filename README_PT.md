# 🚀 FeedbackRH - Sistema de Gestão de Feedbacks

## 📋 Sobre o Projeto

**FeedbackRH** é uma plataforma moderna e vibrante para gestão de feedbacks entre colaboradores. Com design colorido e chamativo, permite que funcionários e gestores compartilhem feedbacks contínuos de forma simples e eficaz.

## ✨ Funcionalidades

- ✅ **Autenticação de Usuários** - Sistema completo de login e cadastro
- ✅ **Dashboard Interativo** - Visualize estatísticas e métricas em tempo real
- ✅ **Envio de Feedbacks** - Envie feedbacks categorizados com avaliações
- ✅ **Histórico Completo** - Veja todos os feedbacks recebidos e enviados
- ✅ **Design Vibrante** - Interface colorida com gradientes e animações
- ✅ **Banco de Dados** - Persistência de dados com Supabase
- ✅ **Responsivo** - Funciona em desktop e mobile

## 🎨 Categorias de Feedback

- 🎯 Desempenho
- 💬 Comunicação
- 🤝 Trabalho em Equipe
- 👑 Liderança
- 💡 Criatividade
- ⚡ Proatividade

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React** - Biblioteca JavaScript para UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização com classes utilitárias
- **React Router** - Navegação entre páginas
- **Motion (Framer Motion)** - Animações suaves
- **Lucide React** - Ícones modernos
- **Sonner** - Notificações toast

### Backend
- **Supabase** - Backend as a Service
  - PostgreSQL Database
  - Authentication
  - Edge Functions (Deno)
- **Hono** - Framework web leve para Edge Functions

## 📦 Estrutura do Projeto

```
/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Dashboard.tsx          # Dashboard principal
│   │   │   ├── FeedbackForm.tsx       # Formulário de feedback
│   │   │   ├── FeedbacksList.tsx      # Lista de feedbacks
│   │   │   ├── Home.tsx               # Página inicial
│   │   │   ├── Login.tsx              # Página de login
│   │   │   ├── Signup.tsx             # Página de cadastro
│   │   │   ├── Root.tsx               # Layout raiz
│   │   │   └── ui/                    # Componentes UI reutilizáveis
│   │   ├── App.tsx                    # Componente principal
│   │   └── routes.tsx                 # Configuração de rotas
│   └── styles/
│       ├── index.css                  # Estilos globais
│       ├── theme.css                  # Tema e variáveis CSS
│       └── tailwind.css               # Configuração Tailwind
├── supabase/
│   └── functions/
│       └── server/
│           ├── index.tsx              # API backend
│           └── kv_store.tsx           # Utilitários de banco de dados
└── package.json
```

## 🚀 Como Usar no VS Code

### 1. Exportar o Projeto

Você pode exportar este projeto diretamente do Figma Make para usar no VS Code.

### 2. Instalar Dependências

```bash
npm install
# ou
pnpm install
# ou
yarn install
```

### 3. Executar Localmente

```bash
npm run dev
# ou
pnpm dev
# ou
yarn dev
```

O aplicativo estará disponível em `http://localhost:5173`

### 4. Build para Produção

```bash
npm run build
# ou
pnpm build
# ou
yarn build
```

## 🗄️ Sobre o Banco de Dados

Este projeto usa **Supabase** como backend, que é configurado automaticamente no Figma Make. 

### Importante sobre MongoDB

Você mencionou uma connection string do MongoDB, mas este projeto foi desenvolvido para usar **Supabase** (PostgreSQL) porque:

1. ✅ Está pré-configurado no ambiente Figma Make
2. ✅ Inclui autenticação integrada
3. ✅ Oferece Edge Functions para APIs
4. ✅ É gratuito para começar

### Para Usar MongoDB no VS Code

Se você quiser migrar para MongoDB após exportar:

1. Instale o driver do MongoDB:
```bash
npm install mongodb mongoose
```

2. Substitua as chamadas do Supabase pelas do MongoDB
3. Use sua connection string:
```javascript
mongodb+srv://admin:Riverdale02@cluster0.bqvpfo6.mongodb.net/rh_feedbacks?retryWrites=true&w=majority&family=4
```

## 🌐 Deploy

### Opções de Deploy Recomendadas:

1. **Vercel** (Recomendado)
   - Deploy automático a partir do GitHub
   - `vercel --prod`

2. **Netlify**
   - Drag & drop ou Git integration
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **GitHub Pages**
   - Para sites estáticos
   - Requer configuração adicional de roteamento

### Deploy com GitHub (seu usuário: gustatoinoinoinoin)

```bash
# Inicializar repositório Git
git init
git add .
git commit -m "Initial commit - FeedbackRH"

# Conectar ao GitHub
git remote add origin https://github.com/gustatoinoinoinoin/feedbackrh.git
git branch -M main
git push -u origin main
```

## 👥 Primeiros Passos

1. **Acesse a página inicial** - Interface vibrante de boas-vindas
2. **Crie uma conta** - Escolha seu nome, email, senha e função
3. **Faça login** - Entre com suas credenciais
4. **Explore o Dashboard** - Veja estatísticas e opções
5. **Envie Feedbacks** - Compartilhe feedbacks com colegas
6. **Visualize Feedbacks** - Acompanhe feedbacks recebidos e enviados

## 🎯 Funções de Usuário

- **Colaborador** - Pode enviar e receber feedbacks
- **Gestor** - Mesmas permissões + visão de equipe
- **RH** - Acesso completo ao sistema

## 🔐 Segurança

- ✅ Senhas armazenadas com hash
- ✅ Autenticação via tokens JWT
- ✅ Validação de dados no backend
- ✅ Proteção contra SQL injection
- ✅ CORS configurado

## 📱 Responsividade

O sistema foi desenvolvido para funcionar perfeitamente em:
- 💻 Desktop (1920px+)
- 💻 Laptop (1366px+)
- 📱 Tablet (768px+)
- 📱 Mobile (375px+)

## 🎨 Paleta de Cores

- **Roxo**: `#9333ea` - Principal
- **Rosa**: `#ec4899` - Secundário
- **Laranja**: `#f97316` - Destaque
- **Ciano**: `#06b6d4` - Informação
- **Verde**: `#10b981` - Sucesso
- **Amarelo**: `#fbbf24` - Atenção

## 📄 Licença

Este projeto foi criado no Figma Make e está livre para uso e modificação.

## 🤝 Contribuindo

Sinta-se à vontade para:
- Adicionar novas funcionalidades
- Melhorar o design
- Corrigir bugs
- Adicionar testes

## 📞 Suporte

Para dúvidas sobre o Figma Make, consulte a documentação oficial.

---

**Desenvolvido com ❤️ no Figma Make**

🚀 Transforme sua equipe com feedbacks contínuos!
