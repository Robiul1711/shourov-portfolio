# Portfolio (MERN)

| Folder | What | Dev address |
| --- | --- | --- |
| `frontend/` | Public site (React, Vite, Tailwind) | http://localhost:5183 |
| `admin/` | CMS (React, Vite, Tailwind) | http://localhost:5184 |
| `backend/` | API (Express, MongoDB, JWT) | http://localhost:5001 |

## Run it

```sh
npm run setup                          # install everything
cp backend/.env.example backend/.env   # then fill in JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run dev                            # start all three
npm test                               # API tests
```

With `MONGODB_URI` empty, development uses an embedded MongoDB stored in `backend/.data`.
The first start creates the admin account and fills the database from `backend/src/seed-data.js`.
After that, content lives in the database: edit it in the admin, not in the seed file.

## Deploy

1. **MongoDB Atlas**: create a cluster and copy its connection string.
2. **Cloudinary**: copy `CLOUDINARY_URL`. Without it, uploads are lost on hosts with temporary disks.
   Free accounts must also allow PDF delivery (Settings → Security) for the resume to open.
3. **Three Vercel projects** from this repo, one per folder: `backend`, `frontend` and `admin`.
   - Backend: set `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_URL`, `TRUST_PROXY=1` and `CORS_ORIGINS` (the exact
     frontend and admin addresses). Vercel runs `api/index.js`, which does not seed: run `npm run seed` once
     against the production database first. Vercel limits uploads to about 4.5 MB.
   - Frontend and admin: set `VITE_API_URL` to the backend address.
   - Release from inside each folder with `npx vercel deploy --prod`.
4. The backend also runs on Render or Railway: root directory `backend`, start command `npm start`.
5. Log in to the admin and upload the photo, resume and project images again; local uploads are not deployed.
