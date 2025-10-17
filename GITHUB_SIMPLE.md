# 🚀 Upload Simples para GitHub

## ❌ Problema: node_modules muito grande

A pasta `node_modules` tem **milhares de arquivos** e **não deve** ir para o GitHub!

## ✅ Solução: Upload Limpo

### **Passo 1: Execute o Script**
```bash
# Execute este arquivo:
github-upload.bat
```

### **Passo 2: Criar Repositório no GitHub**
1. Acesse [github.com](https://github.com)
2. **"New Repository"**
3. Nome: `PerfectBuilds`
4. **Public** ou **Private**
5. **NÃO** marque "Add README" (já temos)
6. **Create Repository**

### **Passo 3: Conectar e Fazer Upload**
```bash
# Substitua SEU-USUARIO pelo seu username
git remote add origin https://github.com/SEU-USUARIO/PerfectBuilds.git
git push -u origin main
```

### **Passo 4: Recriar node_modules**
```bash
# Após o upload, instale as dependências
npm install
```

---

## 📁 O que vai para o GitHub (apenas ~20 arquivos):

✅ **Código React** (`src/` - 15 arquivos)  
✅ **Configurações** (`package.json`, `vite.config.js`)  
✅ **HTML** (`index.html`)  
✅ **Configurações Vercel** (`vercel.json`)  
✅ **Git ignore** (`.gitignore`)  

❌ **NÃO vai** (`node_modules/` - milhares de arquivos)  
❌ **NÃO vai** (`dist/` - arquivos de build)  

---

## 🎯 Resultado Final

- ✅ **GitHub**: Apenas código essencial
- ✅ **Vercel**: Detecta automaticamente
- ✅ **Deploy**: Funciona perfeitamente
- ✅ **Outros usuários**: Podem fazer `npm install`

---

## 🚀 Próximos Passos

1. **Execute**: `github-upload.bat`
2. **Crie repositório** no GitHub
3. **Faça push**: `git push -u origin main`
4. **Configure Vercel** com o repositório
5. **Deploy automático**!

---

**🎉 Upload limpo e simples para o GitHub!**
