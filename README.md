# ProductHub — Full-Stack Product CRUD Application

A full-stack CRUD application built with:
- **Backend:** ASP.NET Core Web API (.NET 10) with JWT Authentication
- **Frontend:** React.js (Vite)
- **Database:** MSSQL locally (default), plus **Render Free PostgreSQL** (`DATABASE_URL`) and **SQLite** (`USE_SQLITE=true`) support for free cloud deployment.

## Features
1. **Admin Login** (`admin` / `admin1234`) protected with JWT Bearer tokens.
2. **Product CRUD** (Create, Read, Update, Delete) with `Name`, `Price`, `ImageUrl`, and optional `Description`.
3. **Product Cards & Demo Images**: Products are displayed in a responsive card grid with built-in demo SVG images (`/demo-images/*.svg`) and a 1-click demo image picker in the Add/Edit form.

---

## Deploy Free on Render

This repository includes a multi-stage [Dockerfile](Dockerfile) and [render.yaml](render.yaml).

### Option A: Blueprint (Recommended — Free Web Service + Free PostgreSQL)
1. Go to [Render Dashboard](https://dashboard.render.com/) -> **New +** -> **Blueprint**.
2. Select your GitHub repository (`pnitheeskumar/Practical_Test`).
3. Render automatically provisions a **free PostgreSQL database** (`producthub-db`) and your **free Docker web service** (`producthub-crud`) with `DATABASE_URL` and `Jwt__Key` wired up.
4. Click **Apply**.

### Option B: Web Service Only (Zero-config SQLite)
If you create a **Web Service** manually instead of a Blueprint, just add one environment variable:
- `USE_SQLITE` = `true`

---

## Run Locally with MSSQL

### 1. Database (MSSQL)
By default, `backend/appsettings.json` connects to:
```
Server=(localdb)\mssqllocaldb;Database=PracticalExamProductDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True
```
If you use SQL Server Express or a full SQL Server instance, update `ConnectionStrings:DefaultConnection` in `backend/appsettings.json`.
On startup, the API automatically creates the database/tables (`EnsureCreatedAsync`) and seeds the `admin` user and 4 demo products. You can also inspect `database/schema.sql`.

### 2. Run the Backend (ASP.NET Web API)
```powershell
cd backend
dotnet run
```
The API listens on `http://localhost:5250`.

### 3. Run the Frontend (React.js)
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### Admin Credentials
- **Username:** `admin`
- **Password:** `admin1234`
