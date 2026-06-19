# 📋 To-Do List — Ionic + Angular + Node.js + PostgreSQL

Aplicativo mobile de gerenciamento de tarefas com autenticação de usuários, controle de acesso por cargos (Admin/Cliente), e rastreamento de quantidade e valor por tarefa.

---

## 🗂️ Estrutura do Projeto

```
projeto-2/
├── backend/          → Servidor Node.js (Express + PostgreSQL)
│   ├── server.js
│   └── package.json
└── src/              → Aplicativo Ionic/Angular
    └── app/
        ├── login/    → Tela de autenticação
        ├── tab1/     → Lista de Tarefas (CRUD)
        ├── tab2/     → Dashboard / Estatísticas
        ├── tab3/     → Gerenciamento de Usuários (Admin)
        └── tabs/     → Navegação por Abas
```

---

## ✅ Pré-requisitos

Antes de começar, certifique-se de ter instalado na sua máquina:

| Ferramenta | Versão Mínima | Link de Download |
|---|---|---|
| Node.js | v18+ | https://nodejs.org |
| npm | v9+ | (incluído no Node.js) |
| PostgreSQL | v14+ | https://www.postgresql.org/download |
| Ionic CLI | v7+ | `npm install -g @ionic/cli` |
| Angular CLI | v18+ | `npm install -g @angular/cli` |

---

## 🚀 Passo a Passo — Configuração Completa

### Passo 1 — Clone o Projeto

```bash
git clone <URL_DO_SEU_REPOSITORIO>
cd projeto-2
```

---

### Passo 2 — Configure o Banco de Dados PostgreSQL

1. Abra o **pgAdmin** ou o terminal do PostgreSQL e execute o seguinte comando para criar o banco de dados:

```sql
CREATE DATABASE todolist;
```

> ⚠️ O servidor cria as tabelas automaticamente ao iniciar. Você **não** precisa criar as tabelas manualmente.

2. Abra o arquivo `backend/server.js` e ajuste as credenciais do banco na seção de configuração:

```js
const pool = new Pool({
  user: 'postgres',        // ← seu usuário do PostgreSQL
  host: 'localhost',
  database: 'todolist',
  password: 'SUA_SENHA',  // ← troque pela sua senha
  port: 5432,
});
```

---

### Passo 3 — Instale as Dependências do Backend

```bash
cd backend
npm install
```

---

### Passo 4 — Inicie o Servidor Backend

```bash
node server.js
```

Você deve ver no terminal:

```
Servidor rodando na porta 3000
Conectando ao banco de dados...
Tabelas sincronizadas com sucesso!
Usuário admin padrão criado (admin / admin123)
```

> 🔐 **Usuário Admin padrão criado automaticamente:**
> - **Usuário:** `admin`
> - **Senha:** `admin123`

Deixe este terminal **aberto e rodando**.

---

### Passo 5 — Instale as Dependências do Frontend

Abra um **novo terminal** na raiz do projeto (`projeto-2/`):

```bash
npm install
```

---

### Passo 6 — Inicie o Aplicativo Ionic

```bash
ionic serve
```

O aplicativo abrirá automaticamente no navegador em:

```
http://localhost:8100
```

Para simular um celular, pressione **F12** no navegador e ative o modo de dispositivo móvel.

---

## 🔑 Primeiro Acesso

1. Na tela de login, entre com as credenciais do admin:
   - **Usuário:** `admin`
   - **Senha:** `admin123`
2. Após o login, você verá as abas: **Tarefas**, **Dashboard** e **Usuários** (exclusiva do Admin).
3. Na aba **Usuários**, cadastre novos usuários com o cargo **CLIENTE** para que eles utilizem o app.

---

## 📱 Funcionalidades do Aplicativo

### 🗒️ Aba 1 — Lista do Dia (Tarefas)
- **Adicionar tarefa**: clique no botão `+` (canto inferior direito).
  - Preencha: **Título**, **Descrição**, **Quantidade** e **Valor unitário (R$)**.
- **Ver detalhes**: clique na tarefa para expandir e ver Qtd, Valor unit. e Total calculado.
- **Marcar como concluída**: clique no checkbox ao lado da tarefa.
- **Editar**: deslize o item para a **esquerda** e clique no ícone de lápis.
- **Excluir**: deslize o item para a **direita** e clique no ícone de lixeira.

### 📊 Aba 2 — Dashboard
- Exibe: progresso geral, total de tarefas, concluídas, pendentes, **quantidade total** e **valor total em R$**.
- Botão de **Sair** (logout) no canto superior direito.

### 👥 Aba 3 — Gerenciar Usuários *(somente Admin)*
- **Listar** todos os usuários cadastrados com seus cargos.
- **Adicionar** novo usuário em 2 passos: dados de acesso + escolha do cargo (CLIENTE ou ADMIN).
- **Excluir** usuário (e todas as suas tarefas são removidas junto, via CASCADE).

---

## 🛠️ Rodando os Dois Servidores Simultaneamente

Você precisará de **dois terminais** abertos ao mesmo tempo:

| Terminal | Pasta | Comando |
|---|---|---|
| Terminal 1 (Backend) | `projeto-2/backend/` | `node server.js` |
| Terminal 2 (Frontend) | `projeto-2/` | `ionic serve` |

---

## 🐞 Problemas Comuns

| Problema | Solução |
|---|---|
| `Error: password authentication failed` | Verifique a senha no `backend/server.js` |
| `Error: database "todolist" does not exist` | Execute `CREATE DATABASE todolist;` no PostgreSQL |
| `CORS error` no navegador | Certifique-se de que o backend está rodando na porta `3000` |
| Porta `8100` ocupada | Use `ionic serve --port 8200` |
| Módulo não encontrado | Execute `npm install` na pasta correspondente |

---

## 📦 Tecnologias Utilizadas

- **Frontend**: Ionic 8, Angular 20, TypeScript
- **Backend**: Node.js, Express 5, CORS
- **Banco de Dados**: PostgreSQL 14+ (`pg` driver)
- **Comunicação**: REST API (HTTP/JSON via `HttpClient` do Angular)
- **Autenticação**: Baseada em `localStorage` (sessão simples)
