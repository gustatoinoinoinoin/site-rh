# 💻 Configuração para VS Code

## 🎯 Compatibilidade Total com VS Code

Este projeto foi criado para ser **100% compatível** com o Visual Studio Code. Todos os arquivos e dependências funcionarão perfeitamente quando você exportar.

## 📦 Extensões Recomendadas para VS Code

### Essenciais:

1. **ES7+ React/Redux/React-Native snippets**
   - ID: `dsznajder.es7-react-js-snippets`
   - Para: Snippets React

2. **Tailwind CSS IntelliSense**
   - ID: `bradlc.vscode-tailwindcss`
   - Para: Autocomplete do Tailwind

3. **ESLint**
   - ID: `dbaeumer.vscode-eslint`
   - Para: Linting de código

4. **Prettier - Code formatter**
   - ID: `esbenp.prettier-vscode`
   - Para: Formatação automática

5. **Auto Rename Tag**
   - ID: `formulahendry.auto-rename-tag`
   - Para: Renomear tags HTML/JSX

### Úteis:

6. **GitLens**
   - ID: `eamodio.gitlens`
   - Para: Git avançado

7. **Path Intellisense**
   - ID: `christian-kohler.path-intellisense`
   - Para: Autocomplete de caminhos

8. **Color Highlight**
   - ID: `naumovs.color-highlight`
   - Para: Ver cores no código

9. **Import Cost**
   - ID: `wix.vscode-import-cost`
   - Para: Ver tamanho dos imports

10. **Thunder Client**
    - ID: `rangav.vscode-thunder-client`
    - Para: Testar APIs

## ⚙️ Configurações Recomendadas

Crie `.vscode/settings.json` na raiz do projeto:

```json
{
  // Editor
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "editor.tabSize": 2,
  "editor.wordWrap": "on",
  
  // Tailwind
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cn\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ],
  "tailwindCSS.emmetCompletions": true,
  
  // TypeScript
  "typescript.updateImportsOnFileMove.enabled": "always",
  "typescript.preferences.importModuleSpecifier": "relative",
  
  // Files
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,
  "files.exclude": {
    "**/node_modules": true,
    "**/dist": true,
    "**/.git": true
  },
  
  // Emmet
  "emmet.includeLanguages": {
    "javascript": "javascriptreact",
    "typescript": "typescriptreact"
  },
  
  // Search
  "search.exclude": {
    "**/node_modules": true,
    "**/dist": true,
    "**/pnpm-lock.yaml": true,
    "**/package-lock.json": true
  }
}
```

## 🎨 Snippets Personalizados

Crie `.vscode/snippets.code-snippets`:

```json
{
  "React Functional Component": {
    "prefix": "rfc",
    "body": [
      "export function ${1:ComponentName}() {",
      "  return (",
      "    <div className=\"${2:className}\">",
      "      ${3:content}",
      "    </div>",
      "  );",
      "}"
    ],
    "description": "React Functional Component"
  },
  "React Component with Props": {
    "prefix": "rfcp",
    "body": [
      "interface ${1:ComponentName}Props {",
      "  ${2:propName}: ${3:type};",
      "}",
      "",
      "export function ${1:ComponentName}({ ${2:propName} }: ${1:ComponentName}Props) {",
      "  return (",
      "    <div className=\"${4:className}\">",
      "      ${5:content}",
      "    </div>",
      "  );",
      "}"
    ],
    "description": "React Component with Props"
  },
  "useState Hook": {
    "prefix": "ust",
    "body": [
      "const [${1:state}, set${1/(.*)/${1:/capitalize}/}] = useState<${2:type}>(${3:initialValue});"
    ],
    "description": "useState Hook"
  },
  "useEffect Hook": {
    "prefix": "uef",
    "body": [
      "useEffect(() => {",
      "  ${1:effect}",
      "  return () => {",
      "    ${2:cleanup}",
      "  };",
      "}, [${3:dependencies}]);"
    ],
    "description": "useEffect Hook"
  }
}
```

## 🐛 Configuração de Debug

Crie `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome against localhost",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src",
      "sourceMaps": true
    }
  ]
}
```

## 📝 Tasks Automáticas

Crie `.vscode/tasks.json`:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "npm: dev",
      "type": "npm",
      "script": "dev",
      "problemMatcher": [],
      "detail": "Start development server"
    },
    {
      "label": "npm: build",
      "type": "npm",
      "script": "build",
      "problemMatcher": [],
      "detail": "Build for production"
    }
  ]
}
```

## 🔧 Prettier Config

Crie `.prettierrc`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

Crie `.prettierignore`:

```
node_modules
dist
build
.next
*.md
pnpm-lock.yaml
package-lock.json
```

## 🎯 ESLint Config (Opcional)

Se quiser adicionar ESLint, instale:

```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D eslint-plugin-react eslint-plugin-react-hooks
```

Crie `.eslintrc.json`:

```json
{
  "env": {
    "browser": true,
    "es2021": true
  },
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:@typescript-eslint/recommended"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaFeatures": {
      "jsx": true
    },
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["react", "@typescript-eslint", "react-hooks"],
  "rules": {
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "@typescript-eslint/no-explicit-any": "warn"
  },
  "settings": {
    "react": {
      "version": "detect"
    }
  }
}
```

## ⌨️ Atalhos Úteis do VS Code

### Básicos:
- `Ctrl + P` - Buscar arquivo
- `Ctrl + Shift + P` - Command Palette
- `Ctrl + B` - Toggle Sidebar
- `Ctrl + J` - Toggle Terminal
- `Ctrl + `` ` - Abrir Terminal

### Edição:
- `Alt + Up/Down` - Mover linha
- `Shift + Alt + Up/Down` - Duplicar linha
- `Ctrl + D` - Selecionar próxima ocorrência
- `Ctrl + /` - Comentar linha
- `Alt + Shift + F` - Formatar documento

### Navegação:
- `Ctrl + Click` - Ir para definição
- `Alt + Left/Right` - Voltar/Avançar
- `Ctrl + Shift + O` - Ir para símbolo
- `F12` - Ir para definição
- `Shift + F12` - Ver referências

### Multi-cursor:
- `Alt + Click` - Adicionar cursor
- `Ctrl + Alt + Up/Down` - Adicionar cursor acima/abaixo
- `Ctrl + Shift + L` - Selecionar todas ocorrências

## 📂 Estrutura de Pastas no VS Code

```
feedbackrh/
├── .vscode/              # Configurações do VS Code
│   ├── settings.json
│   ├── launch.json
│   ├── tasks.json
│   └── snippets.code-snippets
├── node_modules/         # Dependências (não commitar)
├── public/               # Arquivos estáticos
├── src/
│   ├── app/
│   │   ├── components/   # Componentes React
│   │   ├── App.tsx
│   │   └── routes.tsx
│   └── styles/           # Estilos CSS
├── supabase/             # Backend
│   └── functions/
├── .env                  # Variáveis de ambiente (não commitar)
├── .env.example          # Exemplo de variáveis
├── .gitignore
├── .prettierrc
├── .eslintrc.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Tema e Fonte Recomendados

### Temas:
- **One Dark Pro** - Dark theme popular
- **Dracula Official** - Dracula theme
- **Night Owl** - Para trabalhar à noite
- **GitHub Theme** - Tema do GitHub

### Fontes:
- **Fira Code** - Com ligatures
- **JetBrains Mono** - Para código
- **Cascadia Code** - Fonte da Microsoft

Instalar Fira Code:
```json
{
  "editor.fontFamily": "'Fira Code', Consolas, 'Courier New', monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 14
}
```

## 🚀 Produtividade

### Emmet para React:

Digite `div.container` + Tab:
```jsx
<div className="container"></div>
```

Digite `button.btn.btn-primary` + Tab:
```jsx
<button className="btn btn-primary"></button>
```

### Live Server:

Para testar HTML estático:
- Instale: Live Server extension
- Click direito em HTML → "Open with Live Server"

## 📋 Checklist de Setup

- [ ] VS Code instalado
- [ ] Node.js instalado
- [ ] Git instalado
- [ ] Extensões instaladas
- [ ] Settings.json configurado
- [ ] Prettier configurado
- [ ] ESLint configurado (opcional)
- [ ] Snippets criados
- [ ] Terminal integrado funcionando
- [ ] Hot reload funcionando

## 💡 Dicas Pro

1. **Multi-root Workspace**: Abrir frontend e backend juntos
2. **Zen Mode**: `Ctrl + K Z` para foco total
3. **Minimap**: Desabilitar se incomoda
4. **Breadcrumbs**: Ajuda na navegação
5. **Auto Save**: Evita perder trabalho
6. **GitLens**: Ver quem editou cada linha
7. **TODO Highlight**: Destacar TODOs no código
8. **Better Comments**: Comentários coloridos

## 🔍 Troubleshooting

### IntelliSense não funciona:
```bash
# Recarregar window
Ctrl + Shift + P → "Reload Window"
```

### Import paths errados:
```json
// tsconfig.json - adicionar:
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

### Tailwind autocomplete não funciona:
```bash
# Reinstalar extensão
# Verificar settings.json
```

---

**Agora você está pronto para trabalhar como um PRO no VS Code! 🚀**
