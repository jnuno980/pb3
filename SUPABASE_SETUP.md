# Configuração do Supabase para PerfectBuilds

## 🚀 Passo a Passo

### 1. Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Faça login ou crie uma conta
3. Clique em "New Project"
4. Escolha sua organização
5. Configure:
   - **Name**: `perfectbuilds`
   - **Database Password**: (crie uma senha forte)
   - **Region**: escolha a mais próxima
6. Clique em "Create new project"

### 2. Configurar Banco de Dados

1. No painel do Supabase, vá para **SQL Editor**
2. Clique em **New Query**
3. Copie todo o conteúdo do arquivo `supabase-schema-clean.sql`
4. Cole no editor e clique em **Run**

**⚠️ Importante**: Use o arquivo `supabase-schema-clean.sql` que foi criado especificamente para evitar erros de permissão no Supabase.

Isso criará:
- ✅ Tabelas: `products`, `categories`, `compatibility`, `cart_items`
- ✅ Índices para performance
- ✅ Políticas de segurança (RLS)
- ✅ Dados iniciais (categorias e produtos de exemplo)
- ✅ Triggers para timestamps

### 3. Obter Credenciais

1. No painel do Supabase, vá para **Settings** → **API**
2. Copie:
   - **Project URL** (algo como: `https://xxxxx.supabase.co`)
   - **anon/public key** (chave longa)

### 4. Configurar Variáveis de Ambiente

1. No seu projeto React, crie um arquivo `.env` na raiz:
```env
VITE_SUPABASE_URL=https://sua-url-aqui.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
```

2. Substitua os valores pelas suas credenciais do Supabase

### 5. Verificar Configuração

Execute o projeto:
```bash
npm run dev
```

Se tudo estiver correto, você verá:
- ✅ Produtos carregando no catálogo
- ✅ Categorias funcionando
- ✅ Carrinho funcionando
- ✅ Builder funcionando

## 🔍 Verificações Importantes

### Banco de Dados
- [ ] Tabela `products` criada com dados
- [ ] Tabela `categories` criada com dados
- [ ] Tabela `cart_items` criada
- [ ] Tabela `compatibility` criada

### Políticas de Segurança
- [ ] RLS habilitado em todas as tabelas
- [ ] Política de leitura pública para `products`
- [ ] Política de leitura pública para `categories`
- [ ] Política completa para `cart_items`

### Dados Iniciais
- [ ] 7 categorias inseridas (cpu, motherboard, gpu, etc.)
- [ ] Produtos de exemplo inseridos
- [ ] Regras de compatibilidade inseridas

## 🛠️ Troubleshooting

### Erro: "permission denied to set parameter app.jwt_secret"
**Solução**: Use o arquivo `supabase-schema-clean.sql` em vez do `supabase-schema.sql`. O arquivo limpo foi criado especificamente para evitar erros de permissão no Supabase.

### Erro: "Invalid API key"
- Verifique se a chave anônima está correta
- Certifique-se de que não há espaços extras

### Erro: "Failed to fetch"
- Verifique se a URL do projeto está correta
- Confirme se o projeto está ativo no Supabase

### Produtos não carregam
- Verifique se o script SQL foi executado completamente
- Confirme se a tabela `products` tem dados

### Carrinho não funciona
- Verifique se a tabela `cart_items` foi criada
- Confirme se as políticas RLS estão corretas

## 📊 Estrutura das Tabelas

### products
```sql
- id (UUID, PK)
- name (VARCHAR)
- price (DECIMAL)
- image_url (TEXT)
- category (VARCHAR)
- brand (VARCHAR)
- socket (VARCHAR) - para CPU/Motherboard
- tdp_watt (INTEGER) - para PSU
- description (TEXT)
- stock (INTEGER)
- is_active (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### categories
```sql
- id (UUID, PK)
- slug (VARCHAR, UNIQUE)
- name (VARCHAR)
- description (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### cart_items
```sql
- id (UUID, PK)
- session_id (VARCHAR)
- product_id (UUID, FK)
- quantity (INTEGER)
- created_at (TIMESTAMP)
```

### compatibility
```sql
- id (UUID, PK)
- type_a (VARCHAR) - ex: 'cpu_socket'
- value_a (VARCHAR) - ex: 'AM4'
- type_b (VARCHAR) - ex: 'mobo_socket'
- value_b (VARCHAR) - ex: 'AM4'
- is_compatible (BOOLEAN)
- created_at (TIMESTAMP)
```

## 🎯 Próximos Passos

Após configurar o Supabase:

1. **Teste todas as funcionalidades**
2. **Adicione mais produtos** se necessário
3. **Configure domínio personalizado** (opcional)
4. **Configure backups** no Supabase (recomendado)
5. **Monitore performance** no dashboard do Supabase

## 💡 Dicas

- Use o **Table Editor** do Supabase para visualizar/editar dados
- Use o **SQL Editor** para queries complexas
- Monitore **API usage** no dashboard
- Configure **Row Level Security** conforme necessário
- Use **Database Functions** para lógicas complexas (opcional)

---

**Sucesso! 🎉 Seu PerfectBuilds está pronto para uso!**
