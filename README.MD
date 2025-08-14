# ⭐ Roxiler Ratings — Full-Stack Store Rating Platform 🚀

A feature-rich store rating platform built with **Node.js**, **Express**, **Prisma (MySQL)**, and **React (Vite)**. Users can discover stores, submit/update ratings (1–5), and view averages. Admins can manage users/stores with sorting, filtering, and dashboards. Owners can monitor who rated their stores.

![Node.js](https://img.shields.io/badge/Node.js-20.x-brightgreen)
![Express.js](https://img.shields.io/badge/Express.js-Web%20Framework-yellow)
![MySQL](https://img.shields.io/badge/Database-MySQL%208-blue)
![Prisma](https://img.shields.io/badge/ORM-Prisma-2ea44f)
![React](https://img.shields.io/badge/Frontend-React%20(Vite)-61DAFB)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![Contributions Welcome](https://img.shields.io/badge/Contributions-Welcome-ff69b4)

---

## 📌 Overview

**Roxiler Ratings** is a full-stack platform with three roles:

- **USER** — browse/search stores, view average rating + your rating, submit/update your rating, change password.
- **OWNER** — see who rated their store, average rating, change password.
- **ADMIN** — admin dashboard (totals), list/search/sort/paginate users & stores, view user details.

All user inputs are validated (name length, email format, password strength, address length), and ratings are integers **1–5**.

---

## ✨ Features

- ✅ **JWT Auth** with role-based guards (**ADMIN / OWNER / USER**)
- ✅ **Prisma + MySQL** models (`User`, `Store`, `Rating` with unique `(userId, storeId)`)
- ✅ **Ratings**: user can create/update their own rating; average rating per store
- ✅ **Admin**: dashboard counts, users/stores tables with **search**, **sort**, **pagination**
- ✅ **Owner**: see all ratings for their store(s)
- ✅ **Validations**:  
  - Name: 20–60 chars  
  - Address: ≤ 400 chars  
  - Password: 8–16 chars (**≥1 uppercase**, **≥1 special**)  
  - Email: valid format
- ✅ **Security**: CORS, Helmet (optional), bcrypt password hashing

---

## 🧰 Tech Stack

| Layer        | Technology                         |
|--------------|------------------------------------|
| Backend      | Node.js, Express                   |
| Database     | MySQL 8                            |
| ORM          | Prisma                             |
| Frontend     | React (Vite)                       |
| Auth         | JWT + bcrypt                       |
| Validation   | Zod / express-validator (project)  |

---

## 📁 Folder Structure

```

roxiler/
├── server/
│   ├── prisma/                # Prisma schema + migrations
│   ├── src/
│   │   ├── controllers/       # admin, auth, store, rating
│   │   ├── middlewares/       # auth, role guard, error handler
│   │   ├── routes/            # /api/\* routes
│   │   ├── utils/             # helpers (validation, response)
│   │   └── index.js           # app bootstrap (Express)
│   ├── package.json
│   └── .env.example
└── client/
├── src/
│   ├── components/
│   ├── pages/
│   └── main.jsx
├── index.html
├── package.json
└── .env.example

```

## ⚙️ Getting Started (Local Dev)

### 1) Prerequisites
- Node.js **v20+**
- MySQL **8.x**
- Git

### 2) Clone & install
```bash
git clone https://github.com/<your-username>/roxiler-ratings.git
cd roxiler-ratings
````

#### Backend

```bash
cd server
cp .env.example .env
# Set DATABASE_URL, JWT_SECRET, CORS_ORIGIN and PORT in .env

npm install
npm run prisma:generate
npx prisma migrate dev --name init
npm run dev
# API at http://localhost:4000/api
```

#### Frontend

```bash
cd client
cp .env.example .env
# Set VITE_API_URL=http://localhost:4000/api

npm install
npm run dev
# Vite at http://localhost:5173
```

---

## 🧪 Key API Routes

> Base URL: `/api`

### Auth

| Method | Route                   | Description             | Auth |
| -----: | ----------------------- | ----------------------- | ---- |
|   POST | `/auth/register`        | Register a new user     | ❌    |
|   POST | `/auth/login`           | Login & receive JWT     | ❌    |
|   POST | `/auth/change-password` | Change current password | ✅    |

### Stores

| Method | Route         | Description                                |
| -----: | ------------- | ------------------------------------------ |
|    GET | `/stores`     | List stores with filters, sort, pagination |
|    GET | `/stores/:id` | Get store details + avg rating             |

### Ratings

| Method | Route      | Description                               | Auth |
| -----: | ---------- | ----------------------------------------- | ---- |
|   POST | `/ratings` | Create/update rating `{ storeId, value }` | ✅    |

### Admin

| Method | Route              | Description                    | Auth  |
| -----: | ------------------ | ------------------------------ | ----- |
|    GET | `/admin/dashboard` | Totals: users, stores, ratings | ADMIN |
|    GET | `/admin/users`     | List/search/sort users         | ADMIN |
|    GET | `/admin/stores`    | List/search/sort stores        | ADMIN |

---

## 🔐 Environment Variables

### `server/.env`

```env
NODE_ENV=development
PORT=4000
JWT_SECRET=replace-with-a-strong-secret
CORS_ORIGIN=http://localhost:5173
DATABASE_URL="mysql://user:password@localhost:3306/roxiler"
```

### `client/.env`

```env
VITE_API_URL=http://localhost:4000/api
```

---

## 🚀 Production

* `npx prisma migrate deploy`
* Build client: `npm run build` in `/client`
* Serve client with Nginx, reverse proxy `/api` to backend
* Run backend with PM2
* Enable HTTPS with Let’s Encrypt

---

## 🤝 Contributing

1. Fork repo
2. Create branch
3. Commit & push
4. Open PR



