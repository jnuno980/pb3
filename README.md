# PerfectBuilds - Create React App

Sistema para montagem de PCs gamers desenvolvido **100% em React** com Supabase.

> ✅ **Create React App**: Projeto convertido para CRA padrão, igual ao GM_biblioteca!
> ✅ **Migração Completa**: Todos os arquivos PHP foram removidos. Projeto agora é 100% React!

## 🚀 Funcionalidades

### 🎯 Para Usuários:
- **Catálogo de Produtos**: Navegue por componentes de PC com filtros avançados
- **Builder de PC**: Monte seu PC escolhendo componentes compatíveis
- **Carrinho de Compras**: Gerencie seus produtos selecionados
- **Verificação de Compatibilidade**: Sistema que verifica compatibilidade entre componentes
- **Interface Responsiva**: Design moderno e adaptável para todos os dispositivos

### 🎛️ Para Administradores:
- **Dashboard Completo**: Visão geral de produtos, categorias e carrinhos ativos
- **Gerenciamento de Produtos**: Interface intuitiva para adicionar/editar produtos com explicações detalhadas
- **Gerenciamento de Categorias**: Organize produtos por categorias com validações automáticas
- **Sistema de Compatibilidade**: Configure regras para evitar incompatibilidades no builder
- **Monitoramento de Carrinhos**: Visualize e gerencie carrinhos ativos dos usuários
- **Formulários Inteligentes**: Validação automática e tooltips explicativos em todos os campos

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework JavaScript
- **Create React App** - Build tool padrão
- **React Router** - Roteamento
- **Supabase** - Backend como serviço (banco de dados)
- **Lucide React** - Ícones
- **CSS3** - Estilização

## 📋 Pré-requisitos

- Node.js 16+ 
- Conta no Supabase
- Git

## 🔧 Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd PerfectBuilds
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure o Supabase**
   
   a. Crie um projeto no [Supabase](https://supabase.com)
   
   b. Execute o script SQL fornecido em `supabase-schema-clean.sql` no SQL Editor do Supabase
   
   c. Crie um arquivo `.env` na raiz do projeto:
   ```env
   REACT_APP_SUPABASE_URL=sua-url-do-supabase
   REACT_APP_SUPABASE_ANON_KEY=sua-chave-anonima-do-supabase
   ```

4. **Execute o projeto**
   ```bash
   npm start
   ```

5. **Acesse a aplicação**
   - Abra http://localhost:3000 no seu navegador

## 📊 Estrutura do Banco de Dados

### Tabelas principais:

- **products**: Produtos/componentes de PC
- **categories**: Categorias de produtos
- **compatibility**: Regras de compatibilidade entre componentes
- **cart_items**: Itens do carrinho por sessão

### Campos importantes dos produtos:

- `name`: Nome do produto
- `price`: Preço em decimal
- `category`: Categoria (cpu, motherboard, gpu, etc.)
- `brand`: Marca do produto
- `socket`: Socket (para CPU/Motherboard)
- `tdp_watt`: Consumo em watts (para PSU)
- `description`: Descrição detalhada
- `stock`: Quantidade em estoque
- `is_active`: Status ativo/inativo

## 🎛️ Sistema Administrativo

### Acesso:
- **URL**: `/admin`
- **Dashboard**: Visão geral com estatísticas
- **Produtos**: `/admin/products` - Gerenciar catálogo
- **Categorias**: `/admin/categories` - Organizar produtos
- **Compatibilidade**: `/admin/compatibility` - Configurar regras
- **Carrinhos**: `/admin/carts` - Monitorar carrinhos ativos

### Características:
- **Interface Intuitiva**: Formulários com explicações detalhadas
- **Validação Automática**: Campos obrigatórios e formatos corretos
- **Tooltips Explicativos**: Hover sobre ícones ℹ️ para ajuda
- **Feedback Imediato**: Confirmações e mensagens de erro claras
- **Responsivo**: Funciona em todos os dispositivos

## 🎯 Como Usar

### 1. Catálogo
- Navegue pelos produtos disponíveis
- Use os filtros para encontrar componentes específicos
- Adicione produtos ao carrinho

### 2. Builder de PC
- Selecione componentes por categoria
- O sistema verifica compatibilidade automaticamente
- Veja o total estimado em tempo real
- Adicione a build completa ao carrinho

### 3. Carrinho
- Gerencie quantidades dos produtos
- Remova itens indesejados
- Visualize o total da compra

## 🔒 Segurança

- Row Level Security (RLS) habilitado no Supabase
- Políticas de acesso configuradas para usuários anônimos
- Validação de dados no frontend e backend

## 📱 Responsividade

O design é totalmente responsivo e funciona em:
- Desktop
- Tablet
- Mobile

## 🚀 Deploy

### Vercel (Recomendado) 🎯

**Deploy em 3 passos:**

1. **Conecte ao GitHub**:
   - Push seu código para GitHub
   - Conecte repositório no [Vercel](https://vercel.com)

2. **Configure Variáveis**:
   ```
   REACT_APP_SUPABASE_URL = sua-url-do-supabase
   REACT_APP_SUPABASE_ANON_KEY = sua-chave-anonima
   ```

3. **Deploy Automático**:
   - Deploy automático a cada push
   - URL: `https://seu-projeto.vercel.app`

**📋 Guia Completo**: Veja `VERCEL_DEPLOY.md` para instruções detalhadas.

### Netlify (Alternativa)

1. Conecte seu repositório GitHub ao Netlify
2. Configure as variáveis de ambiente
3. Build command: `npm run build`
4. Publish directory: `dist`

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. Verifique se as variáveis de ambiente estão configuradas corretamente
2. Confirme se o banco de dados Supabase foi configurado com o schema fornecido
3. Abra uma issue no GitHub com detalhes do problema

## ✅ Migração 100% Completa

Este projeto foi **completamente migrado** do PHP para React. **Todos os arquivos PHP foram removidos** e substituídos por componentes React modernos.

### 🗑️ **Arquivos PHP Removidos:**
- ❌ `index.php` - Substituído por `index.html` + React
- ❌ `app/` - Configurações PHP removidas
- ❌ `sgbd/` - Sistema PHP removido  
- ❌ `site/` - Páginas PHP removidas
- ❌ `scripts/` - Scripts PHP removidos

### 🚀 **Melhorias Implementadas:**
- ✅ **Interface moderna**: Design responsivo e intuitivo
- ✅ **Performance otimizada**: Vite + React 18
- ✅ **Sistema administrativo**: Interface completa de gerenciamento
- ✅ **Backend moderno**: Supabase em vez de MySQL/PHP
- ✅ **Segurança robusta**: Row Level Security
- ✅ **Manutenção fácil**: Código React bem estruturado

---

**Desenvolvido com ❤️ para a comunidade gamer**
