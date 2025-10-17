# 🎛️ Guia do Sistema Administrativo - PerfectBuilds

## 🚀 Visão Geral

O sistema administrativo do PerfectBuilds oferece uma interface completa e intuitiva para gerenciar todos os aspectos do seu site de montagem de PCs. Com explicações detalhadas e validações automáticas, é fácil manter o conteúdo atualizado.

## 📊 Dashboard Principal

**Acesso:** `/admin`

### Funcionalidades:
- **Estatísticas em Tempo Real**: Visualize o total de produtos, categorias e carrinhos ativos
- **Navegação Rápida**: Acesso direto a todas as funcionalidades administrativas
- **Ações Rápidas**: Botões para adicionar produtos, categorias e regras rapidamente
- **Guia de Uso**: Informações sobre cada seção do sistema

## 🛍️ Gerenciamento de Produtos

**Acesso:** `/admin/products`

### ✅ Funcionalidades Principais:

#### Adicionar/Editar Produtos
- **Formulário Inteligente**: Campos organizados por categoria com explicações detalhadas
- **Validação Automática**: Verificação de campos obrigatórios e formatos corretos
- **Auto-preenchimento**: Slug gerado automaticamente para categorias
- **Upload de Imagens**: Suporte a URLs de imagens com fallback automático

#### Campos Explicados:

**Informações Básicas:**
- **Nome do Produto** ⭐: Nome completo (ex: "AMD Ryzen 5 5600X")
- **Preço** ⭐: Valor em reais (ex: 899.90)
- **Categoria** ⭐: Tipo do componente (cpu, motherboard, gpu, etc.)
- **Marca**: Fabricante (AMD, Intel, NVIDIA, etc.)
- **Estoque**: Quantidade disponível
- **Status**: Ativo/Inativo (produtos inativos não aparecem no catálogo)

**Especificações Técnicas:**
- **Socket**: Tipo de socket (AM4, LGA1700) - importante para CPU/Motherboard
- **TDP/Potência**: Consumo em watts - importante para dimensionar fonte
- **URL da Imagem**: Link para foto do produto (opcional)
- **Descrição**: Detalhes técnicos e características

#### Validações Automáticas:
- ✅ Campos obrigatórios marcados com asterisco (*)
- ✅ Formato de preço validado (números decimais)
- ✅ Verificação de estoque (números inteiros)
- ✅ Validação de URL de imagem
- ✅ Alertas para produtos com estoque zero

## 🏷️ Gerenciamento de Categorias

**Acesso:** `/admin/categories`

### ✅ Funcionalidades Principais:

#### Criar/Editar Categorias
- **Nome da Categoria**: Nome exibido para usuários (ex: "Processadores")
- **Slug**: Identificador único para URLs (gerado automaticamente)
- **Descrição**: Explicação da categoria

#### Categorias Padrão Necessárias:
- `cpu` - Processadores
- `motherboard` - Placas-mãe  
- `gpu` - Placas de vídeo
- `ram` - Memória RAM
- `storage` - Armazenamento
- `psu` - Fontes de alimentação
- `case` - Gabinetes

#### Proteções de Segurança:
- ⚠️ **Não permite exclusão** de categorias com produtos associados
- ⚠️ **Slug único** obrigatório
- ⚠️ **Validação de formato** (apenas letras minúsculas, números e hífens)

## ⚙️ Gerenciamento de Compatibilidade

**Acesso:** `/admin/compatibility`

### ✅ Funcionalidades Principais:

#### Criar Regras de Compatibilidade
- **Tipo A e B**: Especificações a serem comparadas
- **Valor A e B**: Valores específicos para comparação
- **Status**: Compatível ou Incompatível

#### Tipos de Compatibilidade Disponíveis:
- **CPU Socket** ↔ **Motherboard Socket**
- **RAM Type** ↔ **Motherboard RAM**
- **PSU Wattage** ↔ **System Power**
- **Case Size** ↔ **Motherboard Form Factor**

#### Exemplos de Regras:
- ✅ **AM4 CPU** ↔ **AM4 Motherboard** = COMPATÍVEL
- ❌ **AM4 CPU** ↔ **LGA1700 Motherboard** = INCOMPATÍVEL
- ✅ **DDR4 RAM** ↔ **DDR4 Motherboard** = COMPATÍVEL

#### Valores Pré-definidos:
- **Sockets**: AM4, AM5, LGA1700, LGA1200, LGA1151
- **RAM Types**: DDR4, DDR5
- **PSU Watts**: 400W, 500W, 600W, 650W, 750W, 850W, 1000W, 1200W
- **Case Sizes**: Mini-ITX, Micro-ATX, ATX, E-ATX

## 🛒 Gerenciamento de Carrinhos

**Acesso:** `/admin/carts`

### ✅ Funcionalidades Principais:

#### Visualizar Carrinhos Ativos
- **Lista de Sessões**: Todos os carrinhos ativos com informações resumidas
- **Detalhes Completos**: Visualização detalhada de cada carrinho
- **Estatísticas**: Total de itens e valor por carrinho

#### Informações Exibidas:
- **ID da Sessão**: Identificador único do carrinho
- **Data de Criação**: Quando o carrinho foi iniciado
- **Total de Itens**: Quantidade de produtos
- **Valor Total**: Soma dos preços
- **Lista de Produtos**: Detalhes de cada item

#### Ações Disponíveis:
- **Ver Detalhes**: Visualizar todos os itens do carrinho
- **Limpar Carrinho**: Remover todos os itens (com confirmação)

## 🎯 Dicas de Uso

### 📝 Para Adicionar Produtos:
1. **Comece com as categorias**: Certifique-se de que a categoria existe
2. **Use nomes descritivos**: "AMD Ryzen 5 5600X" é melhor que "CPU AMD"
3. **Preencha especificações técnicas**: Socket, TDP, etc.
4. **Adicione descrições detalhadas**: Ajuda os usuários a entender o produto
5. **Configure estoque realista**: Evite frustrações dos clientes

### 🏷️ Para Gerenciar Categorias:
1. **Use slugs simples**: "cpu", "gpu", "motherboard"
2. **Mantenha nomes claros**: "Placas de Vídeo" é melhor que "GPU"
3. **Adicione descrições**: Explique o que cada categoria contém
4. **Não exclua categorias em uso**: Mova produtos primeiro

### ⚙️ Para Configurar Compatibilidade:
1. **Foque em incompatibilidades**: São mais importantes para evitar erros
2. **Use exemplos reais**: Baseie-se em especificações reais de produtos
3. **Teste no builder**: Verifique se as regras funcionam corretamente
4. **Mantenha atualizado**: Adicione novos sockets/formatos conforme necessário

### 🛒 Para Monitorar Carrinhos:
1. **Verifique regularmente**: Identifique abandono de carrinho
2. **Analise padrões**: Veja quais produtos são mais populares
3. **Limpe carrinhos antigos**: Mantenha o sistema limpo
4. **Use para insights**: Entenda o comportamento dos usuários

## 🔧 Recursos Técnicos

### ✅ Validações Automáticas:
- **Campos obrigatórios**: Marcados com asterisco (*)
- **Formatos corretos**: Preços, números, URLs
- **Unicidade**: Slugs únicos, regras não duplicadas
- **Relacionamentos**: Não permite exclusão de categorias em uso

### 🎨 Interface Intuitiva:
- **Tooltips explicativos**: Hover sobre ícones ℹ️ para explicações
- **Alertas visuais**: Cores diferentes para diferentes tipos de informação
- **Navegação clara**: Breadcrumbs e botões de voltar
- **Responsivo**: Funciona em desktop, tablet e mobile

### 🔄 Feedback Imediato:
- **Confirmações**: "Produto adicionado com sucesso!"
- **Erros claros**: Mensagens específicas sobre o que está errado
- **Validação em tempo real**: Campos são validados conforme você digita
- **Estados de loading**: Indicadores visuais durante operações

## 🚀 Próximos Passos

1. **Configure o Supabase**: Execute o schema SQL fornecido
2. **Teste as funcionalidades**: Adicione alguns produtos de exemplo
3. **Configure compatibilidade**: Adicione regras básicas
4. **Monitore carrinhos**: Veja como os usuários interagem
5. **Personalize conforme necessário**: Adapte às suas necessidades

---

**🎉 Sistema Administrativo Completo e Fácil de Usar!**

O sistema foi projetado para ser intuitivo mesmo para usuários sem experiência técnica, com explicações detalhadas e validações automáticas para evitar erros comuns.
