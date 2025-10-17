@echo off
echo ===============================================
echo    PerfectBuilds - Upload GitHub (SIMPLES)
echo ===============================================
echo.

echo Fazendo commit dos arquivos essenciais...
git add package.json vite.config.js index.html .gitignore .eslintrc.cjs vercel.json .vercelignore src/

echo.
echo Commit inicial...
git commit -m "PerfectBuilds React - Core files"

echo.
echo Configurando branch main...
git branch -M main

echo.
echo ===============================================
echo    ✅ PRONTO! Agora:
echo ===============================================
echo 1. Crie repositorio no GitHub: PerfectBuilds
echo 2. Execute: git remote add origin https://github.com/SEU-USUARIO/PerfectBuilds.git
echo 3. Execute: git push -u origin main
echo.
echo node_modules foi IGNORADO (muito grande)
echo Apenas ~20 arquivos essenciais foram enviados
echo ===============================================
pause
