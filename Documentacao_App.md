# Documentação do Aplicativo: Gestão de Tarefas (Ionic + Node.js)

## Visão Geral
Este é um aplicativo mobile-first desenvolvido com **Ionic (Angular)** no frontend e **Node.js (Express)** no backend, utilizando **PostgreSQL** como banco de dados. O objetivo principal do app é fornecer uma plataforma moderna, rápida e segura para que os usuários gerenciem suas tarefas diárias, ao mesmo tempo em que oferece uma área administrativa para o controle de usuários.

---

## 🎨 Design e Interface
O aplicativo adota um estilo de design altamente moderno focado em **Glassmorphism** (texturas que simulam vidro fosco). 
* **Tema Dark (Escuro):** Fundo com gradiente suave em tons de roxo profundo e azul escuro.
* **Elementos Visuais:** Cards translúcidos com bordas arredondadas (20px), fontes limpas, sombras projetadas (box-shadow) e textos de destaque em cor Ciano Neon.
* **Responsividade:** Totalmente adaptável para telas de smartphones.

---

## 🚀 Funcionalidades Principais

### 1. Sistema de Autenticação (Login)
* A primeira tela exige que o usuário entre com seu **nome de usuário** e **senha**.
* O acesso é validado diretamente no banco de dados via API Rest.
* Existem dois perfis de acesso (Roles): **CLIENTE** e **ADMIN**.

### 2. Dashboard Dinâmico (Aba "Dashboard")
* **Mensagem de Boas-vindas:** Um cabeçalho dinâmico recebe o usuário logado pelo nome.
* **Barra de Progresso:** Um card central exibe de 0% a 100% o andamento das tarefas daquele dia.
* **Métricas em Tempo Real:** Cards menores mostram o *Total de Tarefas*, tarefas *Concluídas* e tarefas *Pendentes*.
* **Botão de Logout:** Localizado no cabeçalho, permite encerrar a sessão com segurança e limpar os dados locais.

### 3. Gerenciamento de Tarefas (Aba "Lista do Dia")
* **Lista de Tarefas:** Cada tarefa é um card flutuante que exibe o ID e o Título. Clicar no card expande para mostrar a descrição completa.
* **Adicionar Tarefas (+):** Um botão flutuante (FAB) no canto inferior abre um alerta nativo para cadastrar rapidamente uma nova tarefa (Título e Descrição).
* **Marcar como Concluída:** Um checkbox de fácil acesso permite "riscar" a tarefa, atualizando imediatamente o progresso no Dashboard.
* **Editar e Excluir:** Deslizar a tarefa para os lados revela botões de ação para editar as informações ou excluir a tarefa permanentemente.

### 4. Painel de Administração (Aba "Admin")
* **Acesso Restrito:** Apenas usuários com perfil "ADMIN" podem ver e acessar esta tela.
* **Lista de Usuários:** Exibe todos os usuários cadastrados no banco de dados, mostrando seu ID, Nome e Perfil (Role).
* **Cadastro de Novos Usuários:** Botão flutuante que aciona um formulário de dois passos:
  1. Criação das credenciais (Nome e Senha).
  2. Definição do cargo (Cliente padrão ou Administrador com acesso total).
* **Exclusão de Contas:** Administradores podem apagar contas. Ao fazer isso, todas as tarefas vinculadas àquele usuário são apagadas em cascata por segurança.

---

## ⚙️ Arquitetura Técnica

### Backend (Node.js & Express)
* **Rotas REST:** Arquitetura limpa lidando com requisições GET, POST, PUT e DELETE.
* **Conexão Segura:** Comunicação com o banco Postgres feita através da biblioteca `pg`.

### Banco de Dados (PostgreSQL)
Duas tabelas principais conectadas:
* `usuarios`: Armazena ID, usuário, senha e role.
* `tarefas`: Armazena título, descrição, status de conclusão e possui uma Chave Estrangeira (`usuario_id`) conectando a tarefa ao seu criador. Regra de deleção em cascata aplicada.

### Frontend (Ionic Angular)
* **Páginas e Roteamento:** Dividido de forma inteligente em `login`, `tabs`, `tab1`, `tab2` e `tab3`.
* **Requisições HTTP:** Uso do `HttpClientModule` para comunicar o frontend com a porta `3000` do servidor Express em tempo real.
* **Armazenamento Local:** Utilização do `localStorage` para manter a sessão do usuário ativa e roteá-lo corretamente com os dados necessários.
