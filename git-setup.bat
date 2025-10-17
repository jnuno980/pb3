@echo off
echo ===============================================
echo    PerfectBuilds - Setup GitHub (Etapa 1)
echo ===============================================
echo.

echo Inicializando Git...
git init

echo.
echo Adicionando arquivos essenciais...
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
git commit -m "PerfectBuilds React - Core files"

echo.
echo Configurando branch main...
git branch -M main

echo.
echo ===============================================
echo    PRÓXIMOS PASSOS:
echo ===============================================
echo 1. Crie um repositório no GitHub
echo 2. Execute: git remote add origin https://github.com/SEU-USUARIO/PerfectBuilds.git
echo 3. Execute: git push -u origin main
echo.
echo Após isso, execute as outras etapas do upload-steps.md
echo ===============================================
pause
