# Quick Setup Guide

## Step-by-Step Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start JSON Server
Open a **separate terminal** and run:
```bash
npm run json-server
```

**Expected output:**
```
\{^_^}/ hi!

Loading db.json
Done

Resources
http://localhost:3001/blogs

Home
http://localhost:3001
```

**⚠️ IMPORTANT:** Keep this terminal open and running!

### 3. Start React App
Open **another terminal** and run:
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 4. Open Browser
Navigate to `http://localhost:5173`

## Verify JSON Server is Working

You can test if JSON Server is running by opening:
- http://localhost:3001/blogs

You should see the JSON data with blog posts.

## Common Issues

### Error: "Error loading blogs"
**Cause:** JSON Server is not running

**Solution:**
1. Check if JSON Server is running in another terminal
2. Make sure port 3001 is not being used by another application
3. Restart JSON Server: `npm run json-server`

### Error: ERR_CONNECTION_REFUSED
**Cause:** No server listening on port 3001

**Solution:**
- Start JSON Server first before starting the React app
- Verify the server is running by visiting http://localhost:3001/blogs in your browser

### Port 3001 Already in Use
**Solution:**
- Find what's using the port: `netstat -ano | findstr :3001` (Windows) or `lsof -i :3001` (Mac/Linux)
- Kill the process or change the port in `db.json` and `src/api/blogApi.ts`
