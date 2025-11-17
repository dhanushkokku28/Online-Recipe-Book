# Online Recipe Book

This is a small Next.js App Router application that demonstrates:

- File-based routing in `app/` (`/about`, `/recipes`, `/contact`)
- A static `recipes` page loaded from a local `recipes.json` file (uses `export const dynamic = 'force-static'`).
- A contact form that posts to `/api/contact` and logs submissions to the server console.

Commands

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Build and start:

```
npm run build
npm run start
```
