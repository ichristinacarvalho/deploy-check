# Deploy Check

Checklist de tarefas pré-deploy desenvolvido com **React**, **Recoil** e **styled-components**. A aplicação centraliza o estado global da lista de tarefas e dos filtros fora dos componentes, usando átomos e seletores do Recoil para evitar *prop drilling*.

🔗 **Acesse o projeto online:** [Deploy Check](https://ichristinacarvalho.github.io/deploy-check/)

![Preview do Deploy Check](./public/images/preview.png)

## Funcionalidades

- Adicionar novas checagens de deploy com validação contra entradas vazias
- Marcar e desmarcar tarefas como concluídas (`Concluir` / `Desfazer`) com feedback visual
- Remover tarefas individualmente
- Filtrar a lista em tempo real entre **Todas**, **Pendentes** e **Concluídas**
- Feedback visual para lista ou filtro vazio
- Layout responsivo com paleta escura e tema centralizado via `ThemeProvider`

## Gerenciamento de estado com Recoil

Toda a lógica de estado vive de forma desacoplada dos componentes e é disponibilizada na raiz da aplicação via `<RecoilRoot>`:

- **`tarefasAtom`**: armazena o array global de tarefas (`id`, `texto`, `concluida`).
- **`filtroAtom`**: armazena o filtro ativo (`'todas'`, `'pendentes'` ou `'concluidas'`).
- **`tarefasFiltradasSelector`**: lê os dois átomos e deriva automaticamente a lista filtrada consumida na interface.
- **Hooks utilizados**: `useRecoilState`, `useRecoilValue` e `useSetRecoilState`.

> **Nota de escopo:** Os dados são mantidos apenas em memória durante a sessão, sem persistência em `localStorage` ou backend, com foco no gerenciamento de estado global com Recoil.

## Tecnologias utilizadas

- [React 18](https://react.dev/)
- [Vite](https://vite.dev/)
- [Recoil](https://recoiljs.org/)
- [styled-components](https://styled-components.com/)
- [gh-pages](https://github.com/tschaub/gh-pages)

## Como executar localmente

```bash
# Clone o repositório
git clone [https://github.com/ichristinacarvalho/deploy-check.git](https://github.com/ichristinacarvalho/deploy-check.git)

# Acesse a pasta do projeto
cd deploy-check

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```
