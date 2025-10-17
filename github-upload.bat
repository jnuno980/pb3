@echo off
echo ===============================================
echo    PerfectBuilds - Upload para GitHub
echo ===============================================
echo.

echo Limpando node_modules (nao vai subir)...
if exist node_modules rmdir /s /q node_modules
if exist dist rmdir /s /q dist

echo.
echo Inicializando Git...
git init

echo.
echo Adicionando arquivos essenciais (SEM node_modules)...
git add package.json
git add vite.config.js
git add index.html
git add .gitignore
git add .eslintrc.cjs
git add vercel.json
git add .vercelignore
git add src/

echo.
echo Fazendo commit inicial...
git commit -m "PerfectBuilds React - Ready for Vercel"

echo.
echo Configurando branch main...
git branch -M main

echo.
echo ===============================================
echo    PRÓXIMOS PASSOS:
echo ===============================================
echo 1. Crie um repositorio no GitHub: PerfectBuilds
echo 2. Execute: git remote add origin https://github.com/SEU-USUARIO/PerfectBuilds.git
echo 3. Execute: git push -u origin main
echo.
echo Depois execute: npm install (para recriar node_modules)
echo ===============================================
pause
