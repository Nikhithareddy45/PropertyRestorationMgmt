# Property Restoration Management System

A full-stack web application designed to manage property restoration operations, including customers, properties, technicians, repair requests, and work orders.

## Features

- **Dashboard:** Overview of customers, properties, technicians, and work orders.
- **Customer Management:** Add, view, update, and delete customers.
- **Property Management:** Manage properties and associate them with customers.
- **Technician Management:** Manage technician details and availability.
- **Repair Request Management:** Create requests and track damage type, priority, and status.
- **Work Order Management:** Assign technicians and track restoration progress.
- **Reports & Analytics:** View repair request and work order statistics.

## Technology Stack

- **Frontend:** React.js, JavaScript, Vite, Axios, React Router DOM
- **Backend:** C#, ASP.NET Core Web API, .NET 10
- **Database:** SQL Server
- **ORM:** Entity Framework Core
- **API Testing:** Swagger / OpenAPI

## Project Structure

```text
PropertyRestorationSystem/
├── frontend/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
└── ProjectRestorationAPI/
    ├── Controllers/
    ├── Data/
    ├── Models/
    ├── Migrations/
    └── Program.cs
```

## Setup Instructions

### Backend

```bash
cd ProjectRestorationAPI
dotnet restore
dotnet ef database update
dotnet run
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

Swagger: `https://localhost:7214/swagger/index.html`

*Update the database connection string and API URL according to your local configuration.*

## Database Entities

- Customer
- Property
- Technician
- RepairRequest
- WorkOrder

## Key Concepts Implemented

- RESTful API development
- CRUD operations
- Entity Framework Core
- SQL Server integration
- Database relationships
- React Hooks
- Axios API integration
- React Router
- CORS configuration

## Future Enhancements

- User authentication and authorization
- Image uploads
- Advanced reports and charts
- Search and pagination

## Author

Developed as a full-stack project using React.js, ASP.NET Core Web API, and SQL Server.