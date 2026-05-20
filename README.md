# Broadcast SaaS

Aplicação SaaS para gerenciar conexões, contatos e disparo de mensagens. Cada usuário tem sua própria área isolada de dados.

## Tecnologias

- React + TypeScript + Vite
- Material UI + Tailwind CSS
- Firebase Auth, Firestore e Functions

## Estrutura

```
/web        → frontend
/functions  → firebase functions (scheduler)
```

## Rodando localmente

```bash
# frontend
cd web
npm install
npm run dev

# emulador firebase (em outro terminal, na raiz)
firebase emulators:start
```

Crie o arquivo `web/.env` com as credenciais do Firebase antes de rodar:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Deploy

```bash
cd web && npm run build && cd ..
firebase deploy
```

## Funcionalidades

- Autenticação com e-mail e senha
- CRUD de conexões
- CRUD de contatos por conexão
- Envio e agendamento de mensagens para múltiplos contatos
- Filtro de mensagens por status (enviadas / agendadas)
- Atualização automática de mensagens agendadas via Firebase Functions
- Dados em tempo real com Firestore `onSnapshot`
