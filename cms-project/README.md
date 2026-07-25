# CMS Project

Website + separate Admin panel. Content is stored in MongoDB and the public
site fetches it through the backend API.

## Folders

- `backend` - Express + MongoDB API
- `admin-frontend` - the admin dashboard (login + manage pages), runs on port 5173
- `public-frontend` - the actual public website, runs on port 5174

## 1. MongoDB setup (you fill this in)

Go to `backend/.env.example`, make a copy of it named `.env`, and put your own
MongoDB connection string in `MONGO_URI`.

- If using MongoDB Atlas (cloud, free tier): copy the connection string from
  your cluster, it looks like `mongodb+srv://user:pass@cluster0.mongodb.net/cms`
- If using local MongoDB: `mongodb://localhost:27017/cms`

Also set `JWT_SECRET` to any random string (used to sign login tokens).

```
cd backend
cp .env.example .env
# now open .env and paste your mongo uri + jwt secret
```

## 2. Running without docker

Open 3 terminals:

```
# terminal 1 - backend
cd backend
npm install
npm run dev

# terminal 2 - admin panel
cd admin-frontend
npm install
npm run dev

# terminal 3 - public site
cd public-frontend
npm install
npm run dev
```

Admin panel: http://localhost:5173
Public site: http://localhost:5174
Backend api: http://localhost:5000

## 3. Create your first admin account

The register route is open (not protected) so you can create your first
account. After that you might want to comment it out or protect it.

Send a POST request to `http://localhost:5000/api/auth/register` with:
```json
{ "username": "admin", "password": "yourpassword" }
```
You can do this with Postman, Thunder Client, or curl.

Then login on the admin panel with the same username/password.

## 4. Create your homepage

The public site looks for a page with slug `home` at the `/` route. So in
the admin panel, create a page and set the slug to exactly `home`.

Any other slug becomes its own url, e.g. slug `about` -> `/about` on the
public site.

## 5. Running with docker (optional)

```
docker-compose up --build
```
This spins up mongo + backend + both frontends together. Note: when using
docker-compose, the Mongo URI is already set in `docker-compose.yml`
(points to the mongo container), you don't need your own Atlas credential
for this method - it's only needed for `.env` when running things manually.

## Notes / things still basic and could be improved later

- Block editor in admin panel only supports header/paragraph/equation
  through the UI right now, list/table blocks need to be added via
  the database or api directly for now.
- No image upload yet.
- No pagination on the pages list.
