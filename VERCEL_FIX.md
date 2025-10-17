# 🔧 Corrigir Erro no Vercel

## ❌ Erro Atual:
```
Environment Variable "VITE_SUPABASE_URL" references Secret "vite_supabase_url", which does not exist.
```

## ✅ Solução:

### **Passo 1: Expandir "Environment Variables"**
1. No painel do Vercel, clique em **"> Environment Variables"**
2. Isso vai abrir a seção de variáveis

### **Passo 2: Adicionar as Variáveis**
Clique em **"Add New"** e adicione:

**Variável 1:**
- **Name**: `VITE_SUPABASE_URL`
- **Value**: `https://sua-url.supabase.co` (sua URL real do Supabase)
- **Environment**: `Production, Preview, Development`

**Variável 2:**
- **Name**: `VITE_SUPABASE_ANON_KEY`
- **Value**: `sua-chave-anonima-aqui` (sua chave real do Supabase)
- **Environment**: `Production, Preview, Development`

### **Passo 3: Obter as Credenciais do Supabase**

1. Acesse seu projeto no [Supabase](https://supabase.com)
2. Vá para **Settings** → **API**
3. Copie:
   - **Project URL** (algo como: `https://abcdefghijklmnop.supabase.co`)
   - **anon/public key** (chave longa)

### **Passo 4: Fazer Deploy**
Após adicionar as variáveis, clique em **"Deploy"**

---

## 🚨 Importante:

- ✅ **NÃO** use secrets (não é necessário)
- ✅ **Adicione as variáveis diretamente**
- ✅ **Use os valores reais** do Supabase
- ✅ **Marque todos os ambientes** (Production, Preview, Development)

---

## 📋 Exemplo de Valores:

```
VITE_SUPABASE_URL = https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYzNDU2Nzg5MCwiZXhwIjoxOTUwMTQzODkwfQ.exemplo-de-chave-muito-longa
```

---

## ✅ Após Corrigir:

1. **Deploy** será executado
2. **Site** ficará disponível em: `https://perfect-builds16.vercel.app`
3. **Admin** em: `https://perfect-builds16.vercel.app/admin`

---

**🎯 Resolva as variáveis de ambiente e o deploy funcionará perfeitamente!**
