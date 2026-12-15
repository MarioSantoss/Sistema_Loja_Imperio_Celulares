# Império Celulares

Sistema web para organizar o atendimento, estoque, vendas e fluxo de caixa da loja Império Celulares. A aplicação usa Laravel, Inertia.js, React, Tailwind CSS e Wayfinder.

## O que foi implementado

### Operação da loja

- Dashboard administrativo com estoque, assistências do dia, recebimentos, saldo e movimentações recentes.
- Cadastro e histórico completo de clientes.
- Ordens de assistência com:
    - cliente, aparelho, IMEI, defeito e valor;
    - status de aguardando, em andamento, pronto, entregue ou cancelado;
    - serviço realizado e modelo da peça;
    - prazo, aviso ao cliente, data de entrega e pagamento;
    - garantia calculada automaticamente por dois meses ao concluir;
    - recibo imprimível.
- Vendas com múltiplos itens e cálculo de preço no servidor.
- Baixa automática de estoque e registro de saída no histórico a cada venda.
- Lançamento automático da venda no fluxo de caixa.
- Lançamento automático do pagamento de assistências entregues.
- Entradas e saídas manuais de caixa.
- Registro de devoluções, ajustes e produtos defeituosos enviados ao fornecedor por meio das movimentações de estoque.
- Indicadores de estoque baixo, quantidade disponível e atividades recentes.

### Relatórios

- Relatórios de vendas, assistências, fluxo de caixa e estoque baixo.
- Filtro por data inicial e data final.
- Exportação em CSV compatível com Excel.
- Visualização preparada para impressão e salvamento como PDF pelo navegador.

### Gestão de usuários

- Cadastro de usuários pela área administrativa.
- Perfis de proprietário, gerente e atendente.
- Alteração de nome, e-mail e perfil.
- Proteção do último proprietário contra rebaixamento ou exclusão.
- Cadastro público desabilitado para impedir que visitantes criem contas.

### Catálogo público

- Página pública em `/catalogo`.
- Busca por nome, marca, memória, armazenamento e cor.
- Exibição somente de produtos com estoque disponível.
- Detalhes públicos sem custo de compra, IMEI ou informações internas.

### Autoatendimento

- Página pública para o cliente solicitar assistência, produto ou outro atendimento.
- Registro do nome, telefone, e-mail e descrição da necessidade.
- Fila interna para o dono acompanhar, marcar como “em contato” e concluir.
- Limite de cinco solicitações públicas por minuto por origem.

### Acesso e segurança

- `proprietario`: acesso completo ao sistema, inclusive gestão de usuários.
- `gerente`: acesso operacional ao dashboard, estoque, vendas, caixa, assistências, clientes, solicitações e relatórios; não gerencia usuários.
- `atendente`: acesso limitado às assistências técnicas realizadas ou atribuídas.
- Novos usuários são criados somente pelo proprietário na área administrativa.
- Rotas administrativas protegidas por middleware, policies e gates.
- Vendas atualizam estoque, itens e caixa dentro de uma transação.
- Registros críticos usam bloqueio de linha para evitar duas vendas consumirem a mesma unidade.
- Valores monetários e regras de autorização são validados pelo backend.

## O que ainda precisa ser complementado

- Envio real de mensagens pelo WhatsApp ou automação de ligação. O sistema registra que o cliente foi avisado, mas o contato ainda é feito manualmente.
- Integração com TEF, adquirente, PIX dinâmico ou emissão de NFC-e; os pagamentos são apenas classificados e contabilizados.
- Cadastro formal de fornecedores, pedidos de compra e fluxo específico de troca de produtos.
- Notificações por e-mail quando uma nova solicitação pública chega.
- Rotinas completas de backup, monitoramento e recuperação.
- Telefone, endereço, horários e identidade visual definitiva da loja.

## Requisitos

- PHP 8.3+
- Composer
- Node.js com npm
- MySQL (XAMPP) ou SQLite

## Instalação

```powershell
composer install
Copy-Item .env.example .env
php artisan key:generate
npm install
php artisan migrate
npm run build
php artisan serve
```

Para criar o proprietário pelo seeder, informe as variáveis `SEED_OWNER_EMAIL`, `SEED_OWNER_NAME` e `SEED_OWNER_PASSWORD` no `.env` e execute:

```powershell
php artisan db:seed
```

Não deixe dados de acesso reais no repositório. Usuários podem ser cadastrados pela área administrativa após o primeiro login do proprietário.

### Usando o MySQL do XAMPP no Windows

O `.env` aponta para `DB_HOST=127.0.0.1` e `DB_PORT=3306`. Antes de abrir o sistema, inicie o MySQL pelo painel do XAMPP (botão **Start** em MySQL). O MySQL instalado como serviço do Windows costuma usar a porta 3308 e exige senha; ele não é o banco deste projeto.

## Desenvolvimento

```powershell
composer run dev
```

Ou execute separadamente:

```powershell
php artisan serve
npm run dev
php artisan queue:listen
```

## Testes e validação

```powershell
php artisan test --compact
vendor/bin/pint --dirty --format agent
vendor/bin/phpstan analyse
npm run types:check
npm run build
```

Os testes cobrem permissões por perfil, registro de assistências, garantia, pagamento de assistência, atomicidade de vendas, baixa de estoque, fluxo de caixa, autoatendimento, relatórios, usuários e catálogo.

## Hospedagem gratuita passo a passo

O projeto já inclui `Dockerfile`, `.dockerignore` e `render.yaml` para implantação em uma plataforma Docker.

### Opção 1: Render com subdomínio gratuito

1. Crie uma conta gratuita no [Render](https://render.com/) e no [Neon](https://neon.tech/) ou [Supabase](https://supabase.com/) para o banco PostgreSQL.
2. No banco externo, crie um projeto e anote host, porta, nome do banco, usuário e senha.
3. Envie o projeto para um repositório no GitHub.
4. No Render, escolha **New > Web Service**.
5. Conecte o repositório do GitHub.
6. Configure o ambiente como **Docker** e a camada gratuita disponível no momento.
7. Adicione as seguintes variáveis de ambiente:

```text
APP_NAME=Império Celulares
APP_ENV=production
APP_DEBUG=false
APP_URL=https://SEU-SUBDOMINIO.onrender.com
APP_KEY=resultado_do_comando_php_artisan_key_generate_show
DB_CONNECTION=pgsql
DB_HOST=host_fornecido_pelo_banco
DB_PORT=5432
DB_DATABASE=nome_do_banco
DB_USERNAME=usuario_do_banco
DB_PASSWORD=senha_do_banco
SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=sync
SEED_OWNER_NAME=Nome do Proprietário
SEED_OWNER_EMAIL=seu-email@exemplo.com
SEED_OWNER_PASSWORD=senha-forte-escolhida
```

8. Execute o primeiro deploy. O `Dockerfile` executará as migrações e iniciará o Apache.
9. Depois do deploy, abra o shell do serviço e crie o proprietário:

```text
php artisan db:seed
```

Não execute o seeder com credenciais temporárias ou fracas.

10. Acesse o endereço gratuito fornecido pelo Render, normalmente no formato `https://nome-do-projeto.onrender.com`.

### Domínio gratuito

- Render, Railway e outras plataformas fornecem subdomínios gratuitos enquanto o plano gratuito estiver disponível.
- Para usar `imperiocelulares.com.br`, o registro do domínio no Registro.br ou em outro registrador é pago.
- O plano gratuito pode pausar o serviço por inatividade. Valide os limites atuais da plataforma antes da entrega.

### Segurança antes da publicação

- Gere uma `APP_KEY` própria e use senha forte para o proprietário.
- Não coloque senha real no repositório.
- Exija HTTPS no provedor.
- Faça backup periódico do PostgreSQL.
- Revise mensalmente os limites e o status do plano gratuito.
- Para persistência confiável em produção, não use o SQLite local do container sem um disco persistente.

## Estrutura principal

- `app/Models`: clientes, produtos, assistências, vendas, itens e caixa.
- `app/Http/Controllers`: regras de navegação e fluxos HTTP.
- `app/Http/Requests`: validações e autorização dos formulários.
- `app/Policies`: autorização das ordens de assistência e produtos.
- `database/migrations`: estrutura das tabelas.
- `resources/js/pages`: telas Inertia/React.
- `tests/Feature`: testes dos fluxos críticos.
#   S i s t e m a _ L o j a _ I m p e r i o _ C e l u l a r e s  
 