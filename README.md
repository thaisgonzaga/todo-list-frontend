# To Do List Frontend

Frontend de uma aplicação de gerenciamento de tarefas com autenticação, dashboard protegido e operações de CRUD integradas a uma API backend.

## Objetivo do projeto

Este projeto foi criado para oferecer a interface web de um sistema de tarefas pessoais. O fluxo principal permite:

- cadastrar um novo usuário;
- autenticar com e-mail e senha;
- acessar uma área protegida após login;
- criar, editar, concluir e excluir tarefas;
- visualizar filtros e contadores de tarefas pendentes e concluídas.

O frontend foi estruturado para consumir uma API REST, persistir autenticação localmente e manter o estado da aplicação de forma simples e previsível.

## Arquitetura e stack

### Stack principal

- Vue 3
- Vite
- Pinia
- Vue Router
- Axios

### Requisito de ambiente

- Node.js `^20.19.0 || >=22.12.0`

### Organização do projeto

```text
src/
  components/
    tasks/
      TaskForm.vue
      TaskItem.vue
  pages/
    LoginPage.vue
    RegisterPage.vue
    DashboardPage.vue
  router/
    index.js
  services/
    api.js
  stores/
    auth.js
    tasks.js
  App.vue
  main.js
```

### Responsabilidades por camada

- `pages/`: telas principais da aplicação, como login, cadastro e dashboard.
- `components/tasks/`: componentes reutilizáveis relacionados ao domínio de tarefas.
- `stores/`: gerenciamento de estado com Pinia para autenticação e tarefas.
- `router/`: definição das rotas e proteção de páginas autenticadas.
- `services/api.js`: cliente Axios responsável pela comunicação com a API.

### Decisões arquiteturais relevantes

- A autenticação é persistida em `localStorage` com `token` e `user`.
- O token é enviado automaticamente em cada requisição via interceptor do Axios.
- Respostas `401` removem a sessão local e redirecionam o usuário para `/login`.
- A rota `/dashboard` exige autenticação por meio de guard no Vue Router.

## Acesso e execução do código

### Pré-requisitos

- Node.js na versão compatível com o projeto.
- npm instalado.
- Backend da aplicação em execução e acessível em `http://localhost:80/api`.

### Instalação

```sh
npm install
```

### Execução em desenvolvimento

```sh
npm run dev
```

Esse comando inicia o servidor de desenvolvimento do Vite com hot reload.

### Build de produção

```sh
npm run build
```

Gera os arquivos otimizados para produção.

### Pré-visualização da build

```sh
npm run preview
```

Permite validar localmente o resultado da build gerada.

### Observações importantes sobre acesso

- A URL da API está fixa em `src/services/api.js` como `http://localhost:80/api`.
- O projeto não usa `.env` no estado atual.
- Para o fluxo completo funcionar, o backend precisa expor pelo menos os endpoints de autenticação e tarefas.

## Alterações no código

### Onde alterar cada parte

- Telas e fluxo visual: `src/pages/`
- Componentes de tarefa: `src/components/tasks/`
- Regras de autenticação: `src/stores/auth.js`
- Regras de tarefas: `src/stores/tasks.js`
- Regras de navegação e proteção de rota: `src/router/index.js`
- Configuração de integração com backend: `src/services/api.js`

### Fluxo recomendado para alterações

1. Identificar a camada correta da mudança antes de editar.
2. Ajustar a interface ou comportamento necessário.
3. Validar se a store e a integração com a API continuam coerentes.
4. Verificar navegação, autenticação e atualização do estado na tela.
5. Executar a build para confirmar que a aplicação continua compilando.

## Testes e validações

### Situação atual

O repositório não possui, neste momento:

- testes automatizados;
- lint configurado;
- pipeline de CI/CD;
- configuração por variável de ambiente para a URL da API.

### Validações mínimas recomendadas

Após qualquer alteração, validar manualmente os seguintes fluxos:

1. Cadastro de usuário com redirecionamento para o dashboard.
2. Login com persistência de sessão no `localStorage`.
3. Bloqueio da rota `/dashboard` quando não houver token.
4. Carregamento inicial da lista de tarefas.
5. Criação de nova tarefa.
6. Edição de tarefa existente.
7. Alternância entre tarefa pendente e concluída.
8. Exclusão de tarefa.
9. Funcionamento dos filtros de tarefas.
10. Logout e retorno para a tela de login.

### Validação técnica obrigatória

Executar a build após mudanças relevantes:

```sh
npm run build
```

Se a mudança afetar integração com backend, também é necessário verificar manualmente:

- formato do payload enviado;
- tratamento de erro nas stores e nos formulários;
- comportamento em respostas `401`.

## Limitações conhecidas

- A `baseURL` da API está hardcoded.
- Não há cobertura automatizada de testes.
- Não há padronização de lint/format.
- A documentação deste repositório cobre apenas o frontend.

## Scripts disponíveis

```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

## Próximas melhorias recomendadas

- mover a URL da API para variável de ambiente;
- adicionar testes automatizados para stores e fluxos críticos;
- incluir lint e formatação automatizada;
- documentar contrato esperado da API backend com mais detalhe.
