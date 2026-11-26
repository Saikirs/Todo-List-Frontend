# ToDo List

Aplicação web de gerenciamento de tarefas desenvolvida com **React + Vite**, criada como projeto de estudo do curso **Desenvolvedor Full Stack (SENAC)**.

O projeto permite criar uma conta, fazer login, criar e organizar tarefas, filtrar e ordenar a lista, acompanhar um resumo no dashboard e visualizar indicadores simples de produtividade no Analytics.

> **Importante:** este projeto é didático. Não existe backend/API real. Os dados de usuários e tarefas são simulados e persistidos no `localStorage` do navegador.

---

## 1. Objetivos do projeto

O Lythra foi estruturado para praticar conceitos fundamentais do ecossistema React:

- componentização e reutilização de UI;
- React Hooks e hooks customizados;
- Context API para autenticação;
- React Router para navegação e rotas protegidas;
- formulários com React Hook Form;
- validação com Zod;
- persistência local com `localStorage`;
- organização de código por páginas, componentes, hooks, serviços e contexto;
- CSS Modules e tokens de design;
- estados de carregamento, erro e estados vazios;
- acessibilidade básica, incluindo labels, `aria-*`, foco de modal e link para pular para o conteúdo.

---

## 2. Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| React | Construção da interface e componentes |
| Vite | Desenvolvimento e build do projeto |
| React Router DOM | Rotas públicas e privadas |
| React Hook Form | Gerenciamento de formulários |
| Zod | Validação dos dados dos formulários |
| `@hookform/resolvers` | Integração entre Zod e React Hook Form |
| Lucide React | Ícones da interface |
| CSS Modules | Estilos isolados por componente/página |
| `@fontsource` | Fontes Nunito, Fredoka e Roboto |
| localStorage | Persistência local dos dados mockados |

### Versões principais

As versões abaixo correspondem ao `package.json` atual do projeto:

- React `19.2.8`
- React DOM `19.2.8`
- React Router DOM `7.18.2`
- Vite `8.2.0`
- React Hook Form `7.87.0`
- Zod `3.25.76`
- `@hookform/resolvers` `5.9.1`
- Lucide React `1.34.0`

---

## 3. Como executar o projeto

### Instalar dependências

```bash
npm install
```

### Iniciar o ambiente de desenvolvimento

```bash
npm run dev
```

O Vite exibirá uma URL local, normalmente semelhante a:

```text
http://localhost:5173/
```

### Build de produção

```bash
npm run build
```

### Testar o build localmente

```bash
npm run preview
```

### Verificar o ESLint

```bash
npm run lint
```

---

## 4. Estrutura do projeto

```text
lythra-frontend/
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── AuthenticatedLayout.jsx
│   │   ├── Badge.jsx
│   │   ├── Button.jsx
│   │   ├── CadastroForm.jsx
│   │   ├── Card.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Header.jsx
│   │   ├── Input.jsx
│   │   ├── LandingBenefits.jsx
│   │   ├── LandingCTA.jsx
│   │   ├── LandingFeatures.jsx
│   │   ├── LandingFooter.jsx
│   │   ├── LandingHero.jsx
│   │   ├── LoginForm.jsx
│   │   ├── Modal.jsx
│   │   ├── PageStateBoundary.jsx
│   │   ├── PriorityBadge.jsx
│   │   ├── PublicLayout.jsx
│   │   ├── RecuperarSenhaForm.jsx
│   │   ├── RouteErrorBoundary.jsx
│   │   ├── Select.jsx
│   │   ├── SideBar.jsx
│   │   ├── StatCard.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskFilters.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   └── TermosDeUsoModal.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── authStorage.js
│   │
│   ├── hooks/
│   │   ├── useAsync.js
│   │   ├── useAtualizarTask.js
│   │   ├── useCriarTask.js
│   │   ├── useExcluirTask.js
│   │   └── useTasks.js
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── AnalyticsPage.jsx
│   │   ├── Cadastro.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── RecuperarSenhaPage.jsx
│   │   └── TasksPage.jsx
│   │
│   ├── routes/
│   │   ├── guards/
│   │   │   └── RequireAuth.jsx
│   │   ├── AppRoutes.jsx
│   │   └── routeConfig.jsx
│   │
│   ├── services/
│   │   ├── mockStorage.js
│   │   ├── taskService.js
│   │   └── usuarioService.js
│   │
│   ├── styles/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── tokens/
│   │   └── index.css
│   │
│   ├── utils/
│   │   └── tasks.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

# 5. Arquitetura geral

O fluxo principal do projeto pode ser entendido assim:

```text
main.jsx
   ↓
App.jsx
   ↓
AuthProvider
   ↓
AppRoutes / React Router
   ↓
┌───────────────────────┐
│ Rotas públicas        │
│ Landing / Login / ... │
└───────────────────────┘

          ou

┌──────────────────────────────┐
│ RequireAuth                  │
│       ↓                      │
│ AuthenticatedLayout          │
│       ↓                      │
│ Dashboard / Tasks / Analytics│
└──────────────────────────────┘
```

Para as tarefas, o fluxo é:

```text
TaskForm
   ↓
useCriarTask / useAtualizarTask / useExcluirTask
   ↓
taskService
   ↓
mockStorage
   ↓
localStorage
```

Para autenticação:

```text
LoginForm / CadastroForm
   ↓
AuthContext
   ↓
usuarioService
   ↓
mockStorage
   ↓
localStorage
```

---

# 6. Componentes

## AuthenticatedLayout

Responsável pelo layout das páginas privadas.

- Renderiza a `SideBar`.
- Renderiza o conteúdo da rota através de `<Outlet />`.
- É usado dentro do grupo protegido pelo `RequireAuth`.

---

## Badge

Componente visual pequeno usado para exibir rótulos/status.

**Props principais:**

- `children` — conteúdo do badge;
- `tone` — estilo visual, com padrão `neutral`;
- `className` — classe adicional.

É utilizado, por exemplo, pelo `PriorityBadge`.

---

## Button

Botão reutilizável do design system.

**Props principais:**

- `variant` — estilo do botão;
- `size` — tamanho (`sm`, `md`, `lg` etc. conforme CSS);
- `className` — classe extra;
- demais props do elemento `<button>` são repassadas com `...props`.

É usado em formulários, modais, ações e estados vazios.

---

## CadastroForm

Formulário de criação de conta.

### Funcionamento

1. Utiliza `react-hook-form` para controlar o formulário.
2. Utiliza Zod para validar:
   - nome obrigatório;
   - e-mail válido;
   - senha com no mínimo 6 caracteres;
   - confirmação da senha;
   - aceite dos termos.
3. Chama `cadastrar()` vindo do `AuthContext`.
4. Após o cadastro, navega para `/dashboard`.
5. Exibe erro de cadastro quando o serviço lança uma exceção.
6. Abre `TermosDeUsoModal` para exibir os termos.

---

## Card

Container visual reutilizado em praticamente toda a aplicação.

**Props:**

- `children`;
- `onClick`;
- `className`;
- outras props HTML.

---

## EmptyState

Representa situações em que não há conteúdo para exibir.

**Props principais:**

- `icon`;
- `title`;
- `description`;
- `actionLabel`;
- `onAction`;
- `titleAs`.

É usado, por exemplo, quando não existem tarefas ou quando uma busca não encontra resultados.

---

## Header

Cabeçalho da área pública.

- Logo/texto do ToDo List;
- link para início;
- link para Sobre;
- link para Login, dependendo da rota atual.

Usa `useLocation()` para saber em qual rota está.

---

## Input

Campo de entrada reutilizável.

Implementado com `forwardRef`, permitindo que `react-hook-form` registre o campo diretamente.

**Props principais:**

- `label`;
- `id`;
- `error`;
- demais props do `<input>`.

Quando `error` existe, o componente aplica estilo de erro e mostra a mensagem.

---

## LandingBenefits

Seção da página inicial que apresenta os benefícios de usar o aplicativo.

Os benefícios são armazenados em uma lista constante e renderizados com `map()`.

---

## LandingCTA

Seção de chamada para ação da landing page.

Direciona o usuário para `/cadastro`.

---

## LandingFeatures

Apresenta as principais funcionalidades do produto:

- gerenciamento de tarefas;
- prioridade e prazo;
- busca e filtros;
- analytics de produtividade.

As funcionalidades são armazenadas em uma constante e renderizadas como cards.

---

## LandingFooter

Rodapé da landing page.

Contém links para:

- Início;
- Sobre;
- Cadastro;
- Login.

Também exibe os créditos do projeto.

---

## LandingHero

Primeira seção da página inicial.

Apresenta:

- mensagem principal;
- descrição do produto;
- CTA para Login;
- âncora para a seção de funcionalidades.

---

## LoginForm

Formulário de autenticação.

### Funcionamento

1. Usa `react-hook-form`.
2. Usa Zod para validar e-mail e senha.
3. Chama `login(email, senha)` do `AuthContext`.
4. Se as credenciais forem válidas, redireciona para `/dashboard`.
5. Se forem inválidas, mostra `E-mail ou senha incorretos.`.

---

## Modal

Modal reutilizável com suporte básico de acessibilidade.

### Recursos

- renderização com `createPortal`;
- foco inicial no diálogo;
- retorno do foco ao elemento anterior;
- fechamento com `Escape`;
- fechamento ao clicar no overlay;
- `role="dialog"` e `aria-modal="true"`.

**Props:**

- `open`;
- `onClose`;
- `title`;
- `children`.

---

## PageStateBoundary

Componente responsável por estados genéricos de carregamento e erro de páginas.

### Estados

- carregando → mostra mensagem de carregamento;
- erro → mostra `EmptyState` com opção de recarregar;
- vazio → pode mostrar um estado vazio configurado;
- caso contrário → renderiza `children`.

---

## PriorityBadge

Transforma valores internos de prioridade em badges visuais.

Mapeamento:

| Valor | Rótulo | Tom |
|---|---|---|
| `baixa` | Baixa | `neutral` |
| `media` | Média | `secondary` |
| `alta` | Alta | `primary` |
| `urgente` | Urgente | `danger` |

Internamente utiliza o componente `Badge`.

---

## PublicLayout

Layout compartilhado pelas rotas públicas.

Renderiza:

- link de acessibilidade “Pular para o conteúdo”;
- `Header`;
- `<Outlet />` para a página atual.

---

## RecuperarSenhaForm

Formulário de recuperação de senha.

No estado atual, o fluxo é **mockado**: após um e-mail válido, o componente apenas altera o estado local para mostrar a mensagem de instrução enviada.

Não existe envio de e-mail real.

---

## RouteErrorBoundary

Tela de fallback utilizada quando ocorre uma exceção durante a renderização de uma rota que possui `errorElement`.

Mostra uma mensagem genérica e um link para retornar ao início.

---

## Select

Componente reutilizável para `<select>`.

Assim como `Input`, usa `forwardRef` e pode ser conectado ao `react-hook-form`.

**Props principais:**

- `label`;
- `id`;
- `error`;
- `children`;
- demais props do `<select>`.

---

## SideBar

Navegação das páginas privadas.

Links atuais:

- `/dashboard` — Painel;
- `/tasks` — Tarefas;
- `/analytics` — Analytics.

Também contém o botão de logout.

Os links são renderizados com `NavLink` para aplicar estilo à rota ativa.

---

## StatCard

Card de indicador numérico.

**Props principais:**

- `icon`;
- `label`;
- `value`;
- `tone`.

É usado no Dashboard e Analytics.

---

## TaskCard

Representa uma tarefa individual na lista.

### Funções

- exibir título, prioridade e prazo;
- indicar tarefa concluída;
- alternar entre pendente/concluída;
- editar tarefa por modal;
- excluir tarefa com confirmação;
- mostrar erro de uma ação quando necessário.

Utiliza `useAtualizarTask`, `useExcluirTask`, `Modal`, `TaskForm`, `PriorityBadge` e funções de `utils/tasks`.

---

## TaskFilters

Componente de filtros e ordenação das tarefas.

Possui:

- busca textual;
- filtro por status;
- filtro por prioridade;
- ordenação por mais recentes, prazo ou prioridade.

Recebe:

- `filtros`;
- `onChangeFiltros`.

---

## TaskForm

Formulário de criação e edição de tarefas.

### Validação

- título obrigatório;
- prioridade obrigatória e limitada a `baixa`, `media`, `alta` ou `urgente`;
- prazo opcional.

### Comportamento

- sem `tarefaEmEdicao`: cria uma nova tarefa;
- com `tarefaEmEdicao`: atualiza a tarefa;
- após criar, limpa o formulário;
- executa `aoSalvar()` após sucesso;
- pode receber `aoCancelar()` no modo de edição.

---

## TaskList

Renderiza a coleção de tarefas recebida.

Se a lista estiver vazia, decide entre dois `EmptyState`:

- nenhum resultado por causa de filtros;
- nenhuma tarefa cadastrada.

Quando existem tarefas, renderiza um `TaskCard` para cada item.

---

## TermosDeUsoModal

Conteúdo de termos de uso do projeto.

É aberto pelo `CadastroForm` e utiliza o componente `Modal`.

Os termos informam que:

- o projeto é didático;
- os dados de cadastro e tarefas são armazenados localmente;
- não existe servidor real;
- o usuário pode limpar os dados locais do site.

---

# 7. Contexto de autenticação

## AuthContext.jsx

Centraliza o estado de autenticação da aplicação.

O `AuthProvider` expõe:

```js
{
  usuario,
  autenticado,
  carregando,
  login,
  logout,
  cadastrar,
}
```

### `login(email, senha)`

- chama `usuarioService.verificarCredenciais()`;
- salva o usuário no estado React;
- persiste o ID do usuário no `localStorage`;
- retorna o usuário ou `null`.

### `cadastrar(dados)`

- chama `usuarioService.criar()`;
- salva o novo usuário no estado;
- persiste o ID da sessão;
- retorna o usuário criado.

### `logout()`

Remove o usuário do estado e apaga o ID persistido.

### Hidratação da sessão

Ao iniciar a aplicação, o `AuthProvider` lê o ID salvo no `localStorage` e consulta o `usuarioService` para reconstruir a sessão.

---

## authStorage.js

Centraliza a chave de sessão:

```text
`todolist:sessao`
```

Funções:

- `lerUsuarioIdPersistido()`;
- `persistirUsuarioId(usuarioId)`.

---

# 8. Rotas

As rotas são configuradas em `src/routes/routeConfig.jsx` e disponibilizadas por `AppRoutes.jsx`.

## Rotas públicas

| Rota | Página |
|---|---|
| `/` | Landing Page |
| `/login` | Login |
| `/cadastro` | Cadastro |
| `/recuperar-senha` | Recuperação de senha |
| `/about` | Sobre |
| `*` | Página 404 |

## Rotas privadas

| Rota | Página |
|---|---|
| `/dashboard` | Dashboard |
| `/tasks` | Gerenciamento de tarefas |
| `/analytics` | Analytics |

As rotas privadas passam primeiro pelo `RequireAuth` e depois pelo `AuthenticatedLayout`.

---

## RequireAuth.jsx

Guardião das rotas privadas.

Fluxo:

```text
carregando?
 └─ sim → não renderiza a rota ainda

autenticado?
 ├─ sim → renderiza <Outlet />
 └─ não → Navigate para /login
```

---

# 9. Páginas

## LandingPage

Composição:

```text
LandingHero
LandingFeatures
LandingBenefits
LandingCTA
LandingFooter
```

---

## LoginPage

Página simples que renderiza o `LoginForm`.

---

## CadastroPage

Página simples que renderiza o `CadastroForm`.

---

## RecuperarSenhaPage

Página que renderiza o `RecuperarSenhaForm`.

---

## About

Explica os conceitos praticados no projeto, incluindo:

- componentização;
- hooks;
- roteamento;
- autenticação;
- tarefas;
- analytics.

---

## DashboardPage

Painel principal do usuário autenticado.

Exibe:

- nome do usuário;
- total de tarefas;
- tarefas pendentes;
- tarefas concluídas;
- tarefas atrasadas;
- até 5 próximas tarefas pendentes.

As próximas tarefas são ordenadas por prazo.

---

## TasksPage

Área principal de gerenciamento de tarefas.

Composta por:

1. `TaskForm` para criar tarefas;
2. `TaskFilters` para busca/filtro/ordenação;
3. `PageStateBoundary` para carregamento/erro;
4. `TaskList` para renderização das tarefas.

---

## AnalyticsPage

Calcula indicadores a partir das tarefas do usuário:

- taxa de conclusão;
- quantidade concluída nos últimos 7 dias;
- tarefas concluídas por dia;
- tarefas pendentes por prioridade.

---

## NotFoundPage

Página 404 para rotas que não existem.

---

# 10. Hooks customizados

## useAsync

Hook genérico para executar uma função assíncrona e controlar:

```js
{
  dado,
  carregando,
  erro,
  recarregar,
}
```

Também possui mecanismo simples para evitar atualização de estado após o efeito ser cancelado.

---

## useTasks

Responsável por buscar e preparar as tarefas do usuário atual.

### Etapas

1. pega `usuario.id` do `AuthContext`;
2. chama `taskService.listarPorUsuario()`;
3. aplica busca;
4. aplica filtro de status;
5. aplica filtro de prioridade;
6. aplica ordenação.

Ordenações disponíveis:

- `recente` — mais recentes primeiro;
- `prazo` — prazo mais próximo primeiro;
- `prioridade` — urgente → alta → média → baixa.

---

## useCriarTask

Cria uma tarefa vinculada ao usuário autenticado.

O hook adiciona automaticamente:

```js
usuarioId: usuario.id
```

e chama `taskService.criar()`.

---

## useAtualizarTask

Atualiza parcialmente uma tarefa usando `taskService.atualizar()`.

Controla o estado:

- `enviando`;
- `erro`.

---

## useExcluirTask

Exclui uma tarefa pelo ID usando `taskService.remover()`.

Também controla:

- `enviando`;
- `erro`.

---

# 11. Serviços e persistência

## mockStorage.js

É a camada responsável pelo armazenamento local genérico.

### Funções

- `readCollection(colecao, fixture)` — lê a coleção ou a cria a partir do fixture;
- `writeCollection(colecao, dados)` — salva no localStorage;
- `delay(ms)` — simula latência de API;
- `generateId(prefix)` — gera IDs para novos registros.

Prefixo usado:

```text
`todolist:mock:`
```

---

## usuarioService.js

Responsável pelas operações dos usuários:

- `buscarPorId(id)`;
- `verificarCredenciais(email, senha)`;
- `criar(dados)`.

Também impede dois cadastros com o mesmo e-mail, comparando os e-mails sem diferenciar maiúsculas/minúsculas.

### Usuário de demonstração

O projeto possui um usuário inicial no fixture:

```text
E-mail: demo@todolist.com
Senha: demo123
```

---

## taskService.js

Responsável pelo CRUD de tarefas.

### Operações

- `listarPorUsuario(usuarioId)`;
- `criar(dados)`;
- `atualizar(id, dadosParciais)`;
- `remover(id)`.

Uma tarefa possui, entre outros campos:

```js
{
  id,
  usuarioId,
  titulo,
  status,
  prioridade,
  prazo,
  criadoEm,
  atualizadoEm,
  concluidoEm,
}
```

Ao concluir uma tarefa, `concluidoEm` é preenchido. Ao reabrir, volta para `null`.

---

# 12. Utilitários

## utils/tasks.js

Possui funções compartilhadas relacionadas a tarefas.

### `formatarPrazo(prazo)`

Converte uma data `YYYY-MM-DD` para uma representação curta em português.

### `estaAtrasada(task)`

Indica se uma tarefa pendente possui prazo anterior ao dia atual.

Tarefas concluídas nunca são consideradas atrasadas.

---

# 13. Formulários e validação

O projeto usa duas ferramentas em conjunto:

```text
React Hook Form
       ↓
      Zod
       ↓
  dados válidos
       ↓
 função de envio
```

Formulários com validação Zod:

- `LoginForm`;
- `CadastroForm`;
- `RecuperarSenhaForm`;
- `TaskForm`.

`Input` e `Select` usam `forwardRef`, permitindo o registro dos campos pelo `react-hook-form`.

---

# 14. Design e estilos

O projeto utiliza **CSS Modules**.

Cada componente/página possui seu arquivo de estilo separado.

Exemplo:

```text
components/Button.jsx
styles/components/Button.module.css
```

Os tokens ficam em `src/styles/tokens/`:

- `colors.css`;
- `spacing.css`;
- `typography.css`;
- `effects.css`;
- `breakpoint.css`;
- `scrollbar.css`.

A identidade visual utiliza principalmente tons de coral, verde pastel e neutros quentes.

### Fontes

O projeto inclui:

- Nunito;
- Fredoka;
- Roboto.

---

# 15. Persistência no navegador

Como o projeto não possui backend, os dados são armazenados no `localStorage`.

Principais chaves:

```text
`todolist:sessao`
`todolist:mock:usuarios`
`todolist:mock:tasks`
```

Isso significa que:

- os dados pertencem ao navegador atual;
- limpar os dados do site apaga a persistência local;
- outro navegador ou outro dispositivo não compartilha automaticamente os mesmos dados;
- as senhas são armazenadas localmente em texto simples neste mock didático e **não devem ser tratadas como implementação de autenticação para produção**.

---

# 16. Fluxo completo de autenticação

### Cadastro

```text
CadastroForm
    ↓
useAuth().cadastrar()
    ↓
usuarioService.criar()
    ↓
mockStorage
    ↓
localStorage
    ↓
usuario salvo no AuthContext
    ↓
persistência do ID da sessão
    ↓
/dashboard
```

### Login

```text
LoginForm
    ↓
useAuth().login()
    ↓
usuarioService.verificarCredenciais()
    ↓
usuário encontrado?
    ├─ não → mensagem de credenciais inválidas
    └─ sim → AuthContext + localStorage
                 ↓
             /dashboard
```

### Acesso a rota privada

```text
/ dashboard
     ↓
RequireAuth
     ↓
autenticado?
 ├─ sim → DashboardPage
 └─ não → /login
```

---

# 17. Fluxo de criação de tarefa

```text
TaskForm
   ↓
useCriarTask
   ↓
taskService.criar
   ↓
usuarioId é associado
   ↓
mockStorage
   ↓
localStorage
   ↓
TaskForm chama aoSalvar()
   ↓
useTasks recarrega
   ↓
TaskList atualiza
```

As mesmas camadas são utilizadas para edição, conclusão/reabertura e exclusão.

---

# 18. Estados de UI

O projeto separa os estados de carregamento/erro/vazio para evitar que cada página precise implementar a mesma lógica.

### Carregamento

`PageStateBoundary` mostra uma mensagem de carregamento.

### Erro

`PageStateBoundary` mostra um estado de erro com opção de tentar novamente.

### Lista vazia

`TaskList` usa `EmptyState` para diferenciar:

- nenhuma tarefa existente;
- nenhum resultado com os filtros atuais.

---

# 19. Acessibilidade

Algumas práticas presentes no projeto:

- `label` associado a campos com `htmlFor`;
- `aria-label` em controles que precisam de contexto adicional;
- `aria-invalid` nos campos com erro;
- `role="alert"` nas mensagens importantes;
- `role="dialog"` nos modais;
- foco inicial e retorno do foco no modal;
- fechamento de modal por `Escape`;
- link “Pular para o conteúdo” no layout público.

---

# 20. Pontos importantes para manutenção

### Ao criar um novo componente

1. Coloque o JSX em `src/components/`.
2. Crie o CSS correspondente em `src/styles/components/`.
3. Evite repetir componentes básicos quando já existir uma abstração como `Button`, `Input`, `Select` ou `Card`.

### Ao criar uma nova página

1. Crie a página em `src/pages/`.
2. Crie seu CSS em `src/styles/pages/`.
3. Registre a rota em `src/routes/routeConfig.jsx`.
4. Se for privada, coloque-a dentro do grupo protegido por `RequireAuth`.

### Ao criar um novo acesso a dados

Preferencialmente mantenha a separação:

```text
Página/Componente
      ↓
Hook customizado
      ↓
Service
      ↓
Storage/API
```

Isso facilita a futura substituição do mock por um backend real.

---

# 21. Evolução futura

A estrutura atual já deixa alguns pontos preparados para evolução:

- substituir `mockStorage` por uma API real;
- trocar o `usuarioService` mock por autenticação no backend;
- implementar recuperação de senha real;
- persistir dados em banco de dados;
- adicionar testes automatizados;
- centralizar mensagens e tipos de dados;
- melhorar o tratamento global de erros;
- adicionar mais métricas ao Analytics.

---

# 22. Resumo dos diretórios

| Diretório | Responsabilidade |
|---|---|
| `components/` | Componentes reutilizáveis e partes da interface |
| `context/` | Estado global, principalmente autenticação |
| `hooks/` | Regras reutilizáveis e lógica assíncrona |
| `pages/` | Páginas associadas às rotas |
| `routes/` | Configuração e proteção de rotas |
| `services/` | Acesso a dados e persistência mockada |
| `styles/` | CSS Modules e tokens de design |
| `utils/` | Funções utilitárias compartilhadas |
| `assets/` | Imagens e arquivos estáticos importados |
| `public/` | Arquivos públicos diretamente servidos pelo Vite |

---

## 23. Autoria

Projeto desenvolvido por **Gustavo H Giandozo Batista** como projeto de estudo do **SENAC — Desenvolvedor Full Stack**.
