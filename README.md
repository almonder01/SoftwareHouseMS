# Software House Project Management System

A full-stack web application for managing clients, projects, developers, and assignments in a software development company.

Built with **ASP.NET Core Web API (.NET 10)**, **React 19 (Vite)**, and **SQL Server**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite + Tailwind CSS |
| Backend | ASP.NET Core Web API (.NET 10) |
| Database | Microsoft SQL Server |
| ORM | Entity Framework Core 10 |
| HTTP Client | Axios |
| Routing | React Router DOM v7 |
| API Docs | Swagger / OpenAPI |

---

## Prerequisites

- .NET 10 SDK
- Node.js 18+
- SQL Server (local or remote)
- Visual Studio Code

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/almonder01/SoftwareHouseMS.git
cd SoftwareHouseMS
```

### 2. Set Up the Database

Make sure SQL Server is installed and running.

Update the connection string in `appsettings.json` if necessary.

#### Option 1: Using Entity Framework Core Migrations

Open the Package Manager Console and run:

```powershell
Update-Database
```

This will automatically create the `SoftwareHouseDB` database and all required tables.

#### Option 2: Using SQL Script

Open SQL Server Management Studio and execute:

```sql
SHMS_Database.sql
```

This will create the `SoftwareHouseDB` database, all required tables, and insert the seed data.


Recommended: Use SHMS_Database.sql as it includes both the database schema and seed data required for demonstration.


### 3. Configure the Backend

Open `backend/appsettings.json` and update the connection string if needed:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=SoftwareHouseDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

### 4. Run the Backend

```bash
cd backend
dotnet run
```

The API starts on `https://localhost:{port}`. Note the port number.

Swagger UI is available at:
```
https://localhost:{port}/swagger
```

### 5. Configure the Frontend

Open `frontend/src/api/axios.js` and set the correct backend port:

```js
const api = axios.create({
  baseURL: 'http://localhost:{port}/api',
});
```

### 6. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

---

## Project Structure

```
SoftwareHouseMS/
├── backend/
│   ├── Controllers/        ← HTTP request handlers
│   ├── Data/               ← AppDbContext
│   ├── DTOs/               ← Data Transfer Objects + validation
│   ├── Models/             ← Entity classes
│   ├── Repositories/       ← Data access layer
│   ├── Services/           ← Business logic layer
│   ├── appsettings.json
│   └── Program.cs
├── frontend/
│   └── src/
│       ├── api/            ← Axios instance
│       ├── components/     ← Reusable UI components
│       ├── pages/          ← Page components
│       ├── App.jsx
│       └── main.jsx
├── SWE310_Database.sql
└── README.md
```

---

## API Endpoints

### Clients `/api/clients`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/clients` | Get all clients |
| GET | `/api/clients/{id}` | Get client by ID |
| POST | `/api/clients` | Create client |
| PUT | `/api/clients/{id}` | Update client |
| DELETE | `/api/clients/{id}` | Delete client |

### Projects `/api/projects`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/{id}` | Get project by ID |
| POST | `/api/projects` | Create project |
| PUT | `/api/projects/{id}` | Update project |
| DELETE | `/api/projects/{id}` | Delete project |

### Developers `/api/developers`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/developers` | Get all developers |
| GET | `/api/developers/{id}` | Get developer by ID |
| POST | `/api/developers` | Create developer |
| PUT | `/api/developers/{id}` | Update developer |
| DELETE | `/api/developers/{id}` | Delete developer |

### Assignments `/api/projectassignments`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projectassignments` | Get all assignments |
| GET | `/api/projectassignments/{id}` | Get assignment by ID |
| POST | `/api/projectassignments` | Create assignment (duplicate check) |
| PUT | `/api/projectassignments/{id}` | Update assignment |
| DELETE | `/api/projectassignments/{id}` | Delete assignment |

---

## Features

- **Dashboard** – real-time stats including active projects, overdue projects, and unassigned developers with progress bars
- **Client Management** – full CRUD with search
- **Project Management** – full CRUD with status filter (Planning / InProgress / OnHold / Completed), search, and detail page
- **Developer Management** – full CRUD with search
- **Assignment Management** – full CRUD with duplicate prevention
- **Form Validation** – client-side and server-side validation on all inputs
- **Confirmation Dialog** – delete actions require confirmation

---

## Database Schema

```
Client (1) ──── (N) Project (N) ──── (N) Developer
                        │
                 ProjectAssignment
                 (junction table)
```

- Deleting a Client cascades to delete its Projects
- Deleting a Project cascades to delete its Assignments
- A Developer cannot be assigned to the same Project twice

---

