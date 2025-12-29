Mini PocketBase Clone (Custom Backend)

A lightweight backend system inspired by PocketBase, built using Node.js, Express, SQLite, and React.

This project allows you to:

<ul>
<li>Authenticate users (login)</li>

<li>Create dynamic collections</li>

<li>Add, fetch, and delete records</li>

<li>Store data in SQLite</li>

<li>Use JWT-based authentication</li>
</ul>

Backend Setup
1️⃣ Install dependencies
```bash
cd backend 
npm i
```
2️⃣ Start backend server
```bash
npm run dev
```

Authentication Flow
Register User
```bash
POST /register
{
  "email": "test@mail.com",
  "password": "123456"
}
```
Login
```bash
POST /login

Returns:

{
  "token": "JWT_TOKEN"
}
```

Store token in localStorage.


📦 Collections API
```bash
Create Collection
POST /collections
Authorization: Bearer <TOKEN>

{
  "name": "notes"
}
```
Get All Collections
```bash
GET /collections
Authorization: Bearer <TOKEN>

Create Record
POST /collections/notes/records
Authorization: Bearer <TOKEN>

{
  "title": "My Note",
  "content": "Hello World"
}
```
Get Records
```bash
GET /collections/notes/records
Authorization: Bearer <TOKEN>
```