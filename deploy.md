# 🚀 Deploy Rápido - PerfectBuilds

## ⚡ Deploy no Vercel (3 Minutos)

### 1. **Preparar Código**
```bash
# Verificar se tudo está funcionando
npm install
npm run build

# Se tudo OK, fazer commit
git add .
git commit -m "Ready for Vercel deploy"
git push
```

### 2. **Conectar no Vercel**
1. Acesse [vercel.com](https://vercel.com)
2. **"New Project"** → Conecte GitHub
3. Selecione repositório **PerfectBuilds**
4. Configure variáveis:
   ```
   VITE_SUPABASE_URL = sua-url
   VITE_SUPABASE_ANON_KEY = sua-chave
   ```
5. **Deploy** → Aguarde 2-3 minutos

### 3. **Pronto!**
- 🌍 **Site**: https://seu-projeto.vercel.app
- 🎛️ **Admin**: https://seu-projeto.vercel.app/admin
- 🔄 **Updates**: Automático a cada push

---

## 🔧 Deploy Manual (CLI)

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Produção
vercel --prod
```

---

## ✅ Checklist Pós-Deploy

- [ ] Site carrega: https://seu-projeto.vercel.app
- [ ] Catálogo funciona: /catalog
- [ ] Builder funciona: /builder
- [ ] Admin funciona: /admin
- [ ] Carrinho funciona: /cart
- [ ] Produtos carregam do Supabase
- [ ] Responsivo em mobile

---

**🎉 Deploy concluído com sucesso!**
