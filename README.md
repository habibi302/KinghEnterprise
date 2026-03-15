# Printing Shop

Kingh Enterprise is now structured as a small full-stack monorepo with a Vite-powered React client and an Express/MongoDB API server.

## Structure

```text
PrintingShop/
|- client/     # Vite + React storefront
|- server/     # Express API + MongoDB models
|- package.json
|- .gitignore
```

## Getting Started

1. Install root tooling:

   ```bash
   npm install
   ```

2. Install app dependencies:

   ```bash
   npm --prefix client install
   npm --prefix server install
   ```

3. Copy the example environment files if you need custom values:

   ```bash
   copy client\.env.example client\.env
   copy server\.env.example server\.env
   ```

4. Start both apps:

   ```bash
   npm run dev
   ```

## Default Ports

- Client: `http://localhost:5173`
- Server: `http://localhost:3001`

## Notes

- The backend keeps the existing `populerproductimage/` upload folder for compatibility with the current database records.
- The frontend uses a centralized API client, so changing the backend URL only requires updating environment variables.

