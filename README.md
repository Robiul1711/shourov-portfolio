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
3. **Backend** (Render, Railway...): root directory `backend`, start command `npm start`. Set every variable
   from `.env.example`, with `TRUST_PROXY=1` and `CORS_ORIGINS` listing the frontend and admin addresses.
4. **Frontend and admin** (Vercel): two projects from this repo, root directories `frontend` and `admin`,
   each with `VITE_API_URL` set to the backend address.
5. Log in to the admin and upload the photo, resume and project images again; local uploads are not deployed.
