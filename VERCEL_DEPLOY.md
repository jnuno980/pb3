# 🚀 Deploy no Vercel - PerfectBuilds

## 📋 Pré-requisitos

- ✅ Conta no [Vercel](https://vercel.com)
- ✅ Projeto no [Supabase](https://supabase.com) configurado
- ✅ Código no GitHub (recomendado)

## 🚀 Deploy Automático (Recomendado)

### 1. **Preparar o Repositório**

Certifique-se de que seu código está no GitHub:

```bash
git init
git add .
git commit -m "PerfectBuilds React - Ready for Vercel"
git branch -M main
git remote add origin https://github.com/seu-usuario/PerfectBuilds.git
git push -u origin main
```

### 2. **Conectar no Vercel**

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta
3. Clique em **"New Project"**
4. Conecte seu repositório GitHub
5. Selecione o repositório **PerfectBuilds**

### 3. **Configurar Variáveis de Ambiente**

No painel do Vercel, adicione as variáveis:

```
VITE_SUPABASE_URL = sua-url-do-supabase
VITE_SUPABASE_ANON_KEY = sua-chave-anonima
```

**Como obter as credenciais:**
1. No Supabase, vá para **Settings** → **API**
2. Copie a **Project URL**
3. Copie a **anon/public key**

### 4. **Configurações do Build**

O Vercel detectará automaticamente:
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 5. **Deploy**

1. Clique em **"Deploy"**
2. Aguarde o build (2-3 minutos)
3. Seu site estará disponível em: `https://perfectbuilds.vercel.app`

## 🔧 Deploy Manual (CLI)

### 1. **Instalar Vercel CLI**

```bash
npm install -g vercel
```

### 2. **Login no Vercel**

```bash
vercel login
```

### 3. **Configurar Variáveis de Ambiente**

Crie um arquivo `.env.local`:

```env
VITE_SUPABASE_URL=sua-url-do-supabase
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 4. **Deploy**

```bash
vercel
```

### 5. **Produção**

```bash
vercel --prod
```

## ⚙️ Configurações Avançadas

### **Domínio Personalizado**

1. No painel do Vercel, vá para **Settings** → **Domains**
2. Adicione seu domínio: `meusite.com`
3. Configure os DNS conforme instruções
4. Aguarde a propagação (até 24h)

### **Variáveis de Ambiente por Ambiente**

- **Development**: `.env.local`
- **Preview**: Variáveis no painel Vercel
- **Production**: Variáveis no painel Vercel

### **Build Otimizado**

O arquivo `vercel.json` já está configurado para:
- ✅ **SPA Routing**: Todas as rotas redirecionam para `index.html`
- ✅ **Static Build**: Build otimizado para produção
- ✅ **Environment Variables**: Configuradas automaticamente

## 🔍 Verificações Pós-Deploy

### **1. Testar Funcionalidades**

- [ ] **Home**: http://seu-site.vercel.app
- [ ] **Catálogo**: http://seu-site.vercel.app/catalog
- [ ] **Builder**: http://seu-site.vercel.app/builder
- [ ] **Admin**: http://seu-site.vercel.app/admin

### **2. Verificar Banco de Dados**

- [ ] Produtos carregam no catálogo
- [ ] Carrinho funciona
- [ ] Builder verifica compatibilidade
- [ ] Admin consegue gerenciar dados

### **3. Testar Responsividade**

- [ ] **Desktop**: Layout completo
- [ ] **Tablet**: Layout adaptado
- [ ] **Mobile**: Layout otimizado

## 🚨 Troubleshooting

### **Erro: "Failed to fetch"**
- ✅ Verifique se as variáveis de ambiente estão corretas
- ✅ Confirme se o Supabase está ativo
- ✅ Teste as credenciais localmente

### **Erro: "404 on routes"**
- ✅ Verifique se o `vercel.json` está correto
- ✅ Confirme se todas as rotas redirecionam para `index.html`

### **Erro: "Build failed"**
- ✅ Verifique se `npm install` funciona localmente
- ✅ Confirme se não há erros de lint
- ✅ Teste `npm run build` localmente

### **Produtos não carregam**
- ✅ Execute `supabase-schema-clean.sql` no Supabase
- ✅ Verifique se as tabelas foram criadas
- ✅ Confirme se os dados iniciais foram inseridos

## 📊 Monitoramento

### **Vercel Analytics**
1. Ative o **Vercel Analytics** no painel
2. Monitore performance e uso
3. Acompanhe métricas de usuários

### **Supabase Dashboard**
1. Monitore uso da API
2. Acompanhe queries do banco
3. Verifique logs de erro

## 🔄 Updates Automáticos

### **GitHub Integration**
- ✅ **Push para main**: Deploy automático
- ✅ **Pull Requests**: Preview deployments
- ✅ **Rollback**: Fácil reversão de versões

### **Workflow Recomendado**
1. Desenvolva localmente
2. Teste com `npm run dev`
3. Faça commit e push
4. Deploy automático no Vercel
5. Teste em produção

## 💡 Dicas de Performance

### **Otimizações Automáticas do Vercel**
- ✅ **CDN Global**: Distribuição mundial
- ✅ **Compressão**: Gzip automático
- ✅ **Cache**: Headers otimizados
- ✅ **HTTPS**: SSL automático

### **Otimizações do React**
- ✅ **Code Splitting**: Carregamento sob demanda
- ✅ **Tree Shaking**: Código não usado removido
- ✅ **Minificação**: JavaScript e CSS otimizados

---

## 🎉 Deploy Completo!

Seu **PerfectBuilds** estará disponível globalmente com:

- 🌍 **CDN Mundial**: Carregamento rápido
- 🔒 **HTTPS**: Segurança garantida
- 📱 **Responsivo**: Funciona em todos os dispositivos
- ⚡ **Performance**: Otimizado para velocidade
- 🔄 **Updates**: Deploy automático

**URL do seu site**: `https://perfectbuilds.vercel.app`

---

**🚀 Deploy no Vercel concluído com sucesso!**
