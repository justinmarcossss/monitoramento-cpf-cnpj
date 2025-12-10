# Documento no Brasil - Monitoramento de CPFs e CNPJs

Aplicação React + Vite para monitoramento de CPFs e CNPJs.

## 🚀 Deploy na Vercel

### Pré-requisitos

- Conta na [Vercel](https://vercel.com)
- Repositório Git (GitHub, GitLab ou Bitbucket)

### Passo a Passo para Deploy

1. **Acesse o Dashboard da Vercel**
   - Acesse [vercel.com](https://vercel.com) e faça login
   - Clique em **"Add New..."** → **"Project"**

2. **Conecte seu Repositório**
   - Selecione o repositório do projeto
   - Clique em **"Import"**

3. **Configurações do Projeto**

   Na tela de configuração, ajuste os seguintes campos:

   - **Framework Preset**: Selecione **"Vite"** (ou deixe em "Other" se não aparecer)
   - **Root Directory**: Deixe em **"."** (raiz do projeto)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Environment Variables (se necessário)**
   - Se o projeto usar variáveis de ambiente, adicione-as na seção **"Environment Variables"**
   - Exemplo: `VITE_API_URL`, `VITE_API_KEY`, etc.

5. **Deploy**
   - Clique em **"Deploy"**
   - Aguarde o build completar
   - Seu site estará disponível em uma URL da Vercel

### Configurações Importantes

- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: A Vercel detecta automaticamente (recomendado: 18.x ou superior)

## 📦 Estrutura de Diretórios

```
.
├── src/
│   ├── components/          # Componentes React
│   │   ├── landing-v2/      # Componentes da landing page
│   │   └── ui/              # Componentes UI (shadcn/ui)
│   ├── pages/               # Páginas da aplicação
│   ├── lib/                 # Utilitários
│   ├── hooks/               # React Hooks customizados
│   ├── App.jsx              # Componente principal
│   └── main.jsx             # Entry point
├── public/                  # Arquivos estáticos
├── dist/                    # Build de produção (gerado)
├── vite.config.js           # Configuração do Vite
├── package.json             # Dependências e scripts
└── jsconfig.json            # Configuração de paths (@/)
```

## 🛠️ Comandos Disponíveis

### Desenvolvimento
```bash
npm install      # Instalar dependências
npm run dev      # Iniciar servidor de desenvolvimento
```

### Build
```bash
npm run build    # Gerar build de produção
npm run preview  # Preview do build de produção localmente
```

### Lint
```bash
npm run lint     # Executar ESLint
```

## ⚙️ Configurações Técnicas

### Imports Absolutos

O projeto usa imports absolutos com o alias `@/` apontando para `src/`:

```javascript
// ✅ Correto
import Component from '@/components/Component'
import { utils } from '@/lib/utils'

// ❌ Evitar
import Component from '../../components/Component'
```

### Configuração do Vite

- **Base Path**: `/` (configurado em `vite.config.js`)
- **Alias**: `@` → `./src`
- **Output**: `dist/` (padrão do Vite)

### jsconfig.json

O arquivo `jsconfig.json` está configurado para suportar:
- Imports absolutos com `@/`
- JSX em arquivos `.js` e `.jsx`
- Base URL relativa ao diretório raiz

## 📝 Observações Importantes

### React + Vite no Deploy

1. **Build Automático**: A Vercel detecta automaticamente projetos Vite e configura o build
2. **SPA Routing**: Se usar React Router, certifique-se de que todas as rotas redirecionam para `index.html`
3. **Assets**: Todos os assets devem estar em `public/` ou importados via `@/`
4. **Environment Variables**: Variáveis devem começar com `VITE_` para serem expostas no build

### Troubleshooting

**Build falha na Vercel:**
- Verifique se `npm install` executa sem erros
- Confirme que `npm run build` funciona localmente
- Verifique os logs de build na Vercel

**Página em branco após deploy:**
- Verifique se o Output Directory está como `dist`
- Confirme que o Framework Preset está como "Vite"
- Verifique se há erros no console do navegador

**Imports não funcionam:**
- Confirme que `jsconfig.json` está na raiz
- Verifique se `vite.config.js` tem o alias `@` configurado

## 🔗 Links Úteis

- [Documentação Vite](https://vitejs.dev/)
- [Documentação Vercel](https://vercel.com/docs)
- [React Router](https://reactrouter.com/)

## 📧 Suporte

Para mais informações e suporte, entre em contato com Base44 support em app@base44.com.
