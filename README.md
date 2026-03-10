# Task Board

Gerenciamento de tarefas estilo Kanban com colunas **Todo**, **Doing** e **Done**.

## Funcionalidades

- Três colunas: Todo, Doing, Done
- Criar, editar e deletar tarefas
- Drag & Drop para mover tarefas entre colunas
- Prioridades: Alta, Média, Baixa (com cores distintas)
- Contagem de tarefas por coluna
- Persistência local com localStorage
- Modo escuro/claro

## Tech Stack

- React 19 + Vite 7 + TypeScript 5
- Tailwind CSS v4 + shadcn/ui
- TanStack Router v1 + TanStack Query v5
- @dnd-kit (drag and drop)
- React Hook Form + Zod
- next-themes, sonner, framer-motion, lucide-react

## Setup local

```bash
pnpm install
pnpm dev
```

Acesse em http://localhost:3001

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

| Variável | Obrigatório | Descrição |
|---|---|---|
| `VITE_APP_TITLE` | Não | Nome do app |
| `INTERNAL_SECRET` | Sim | Segredo para funções serverless |
| `RESEND_API_KEY` | Não | Chave Resend para envio de emails |
| `RESEND_FROM_EMAIL` | Não | Email remetente |

## Deploy

```bash
vercel --prod
```
