# Blog Application

A React + TypeScript blog application with JSON Server backend.

## Features

- View all blogs in a list
- View detailed blog post
- Create new blog posts
- Responsive design with Tailwind CSS
- Built with TanStack Query for data fetching

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start JSON Server in a separate terminal:
```bash
npm run json-server
```
Or if you prefer to install globally:
```bash
npm install -g json-server
json-server --watch db.json --port 3001
```
Make sure JSON Server is running and you see:
```
  \{^_^}/ hi!

  Loading db.json
  Done

  Resources
  http://localhost:3001/blogs

  Home
  http://localhost:3001
```

4. Start the development server (in another terminal):
```bash
npm run dev
```

## Troubleshooting

**Error: ERR_CONNECTION_REFUSED**
- Make sure JSON Server is running on port 3001
- Check that `db.json` exists in the root directory
- Verify the port 3001 is not being used by another application

## Tech Stack

- React 18
- TypeScript
- Vite
- TanStack Query v5
- Tailwind CSS
- shadcn/ui components
