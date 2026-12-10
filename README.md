# ProductHub — Full-Stack Product CRUD Application

A full-stack CRUD application built with:
- **Backend:** ASP.NET Core Web API (.NET 10) with JWT Authentication
- **Frontend:** React.js (Vite)
- **Database:** Microsoft SQL Server (MSSQL) via Entity Framework Core

## Features
1. **Admin Login** (`admin` / `admin1234`) protected with JWT Bearer tokens.
2. **Product CRUD** (Create, Read, Update, Delete) with `Name`, `Price`, `ImageUrl`, and optional `Description`.
3. **Product Cards & Demo Images**: Products are displayed in a responsive card grid with built-in demo SVG images (`/demo-images/*.svg`) and a 1-click demo image picker in the Add/Edit form.

---

## Deploy on Render (Single Web Service)

This repository includes a multi-stage [Dockerfile](Dockerfile) and [render.yaml](render.yaml) that build the React frontend and serve it directly from the ASP.NET Core Web API on Render.

1. Push this repository to **GitHub**.
2. Go to [Render Dashboard](https://dashboard.render.com/) -> **New +** -> **Web Service** (or **Blueprint** using `render.yaml`).
3. Select your GitHub repository and choose **Docker** as the runtime.
4. Set the required **Environment Variables** in Render:
   - `ConnectionStrings__DefaultConnection` = Your cloud MSSQL connection string (Render does not host MSSQL natively; use **Azure SQL Free Tier**, **Somee.com**, or **MonsterASP.NET**).
   - `Jwt__Key` = Any 32+ character secret string (auto-generated if using `render.yaml`).
5. Click **Deploy Web Service**. On startup, the API creates the tables and seeds `admin` / `admin1234` + 4 demo products.

---

## Run Locally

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
