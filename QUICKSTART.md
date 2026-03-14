# 🚀 Guia Rápido de Início - FeedbackRH

## ⚡ Início Imediato (Figma Make)

O projeto está **pronto para usar** agora mesmo no Figma Make! Basta:

1. ✅ Criar uma conta (botão "Criar Conta Grátis")
2. ✅ Fazer login
3. ✅ Começar a enviar feedbacks!

**Nenhuma configuração adicional necessária!** 🎉

## 💻 Para Usar no VS Code (Após Exportar)

### Passo 1: Instalar Node.js

Baixe e instale do site oficial: https://nodejs.org/ (versão LTS recomendada)

### Passo 2: Abrir o Projeto

```bash
cd feedbackrh
```

### Passo 3: Instalar Dependências

```bash
npm install
```

Se aparecer erro, tente:
```bash
npm install --legacy-peer-deps
```

Ou use pnpm (mais rápido):
```bash
npm install -g pnpm
pnpm install
```

### Passo 4: Executar

```bash
npm run dev
```

Acesse: http://localhost:5173

## 📝 Primeiro Uso

### Criar Conta de Teste

1. Clique em "Criar Conta Grátis"
2. Preencha:
   - **Nome**: João Silva
   - **Email**: joao@empresa.com
   - **Senha**: 123456
   - **Função**: Colaborador
3. Clique em "Criar Conta"

### Fazer Login

1. Use o email e senha que você criou
2. Clique em "Entrar"

### Enviar Primeiro Feedback

1. No Dashboard, clique em "Criar Novo Feedback"
2. Selecione um colega (você precisará criar outra conta para testar)
3. Escolha uma categoria (ex: Desempenho 🎯)
4. Dê uma nota (1-5 estrelas ⭐)
5. Escreva sua mensagem
6. Clique em "Enviar Feedback"

### Ver Feedbacks

1. No Dashboard, clique em "Acessar Feedbacks"
2. Veja as abas:
   - **Recebidos**: Feedbacks que você recebeu
   - **Enviados**: Feedbacks que você enviou

## 🎨 Características do Design

- **Cores Vibrantes**: Gradientes de roxo, rosa, laranja
- **Animações Suaves**: Transições com Motion (Framer Motion)
- **Cards Coloridos**: Cada função tem sua cor
- **Ícones Modernos**: Lucide React
- **Responsivo**: Funciona em qualquer dispositivo

## 🔧 Comandos Úteis

### Desenvolvimento
```bash
npm run dev          # Iniciar servidor de desenvolvimento
```

### Build
```bash
npm run build        # Criar versão de produção
npm run preview      # Visualizar build de produção
```

### Outros
```bash
npm run type-check   # Verificar erros de TypeScript (se configurado)
npm run lint         # Verificar problemas de código (se configurado)
```

## 📱 Testar Responsividade

No navegador:
1. Abra as Ferramentas do Desenvolvedor (F12)
2. Clique no ícone de dispositivo móvel
3. Teste diferentes tamanhos de tela

## 🐛 Problemas Comuns

### Erro: "Cannot find module"
**Solução**: Execute `npm install` novamente

### Erro: "Port 5173 is already in use"
**Solução**: 
```bash
# Windows
npx kill-port 5173

# Mac/Linux
lsof -ti:5173 | xargs kill
```

### Erro ao fazer login/cadastro
**Solução**: Verifique se o backend Supabase está configurado

### Página em branco
**Solução**: 
1. Abra o Console do navegador (F12)
2. Veja os erros
3. Limpe o cache (Ctrl+Shift+Delete)

## 📦 Estrutura de Pastas Explicada

```
src/
├── app/
│   ├── components/       # Componentes React
│   │   ├── Home.tsx     # 🏠 Página inicial
│   │   ├── Login.tsx    # 🔐 Login
│   │   ├── Signup.tsx   # ✍️ Cadastro
│   │   ├── Dashboard.tsx # 📊 Dashboard
│   │   ├── FeedbackForm.tsx # ✉️ Criar feedback
│   │   ├── FeedbacksList.tsx # 📋 Ver feedbacks
│   │   └── ui/          # Componentes reutilizáveis
│   ├── App.tsx          # Componente raiz
│   └── routes.tsx       # Configuração de rotas
└── styles/              # Estilos CSS
```

## 🎯 Próximos Passos

1. ✅ Criar várias contas de teste
2. ✅ Enviar feedbacks entre elas
3. ✅ Explorar todas as categorias
4. ✅ Testar em diferentes dispositivos
5. ✅ Personalizar as cores (se quiser)
6. ✅ Adicionar mais funcionalidades

## 🌟 Funcionalidades Futuras (Ideias)

- [ ] Notificações em tempo real
- [ ] Gráficos de evolução
- [ ] Exportar feedbacks em PDF
- [ ] Filtros avançados
- [ ] Feedbacks anônimos (opcional)
- [ ] Sistema de metas
- [ ] Integração com Slack/Teams
- [ ] Feedback 360 graus

## 📞 Precisa de Ajuda?

- 📖 Leia o README_PT.md completo
- 🔄 Veja MONGODB_MIGRATION.md para migrar banco de dados
- 💡 Consulte a documentação do React
- 🎨 Veja a documentação do Tailwind CSS

## 🎉 Pronto!

Agora você tem um sistema completo de gestão de feedbacks funcionando!

**Divirta-se construindo uma cultura de feedback na sua empresa!** 💪✨
