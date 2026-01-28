# NU Lost & Found - Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Database Setup

### 1. Create PostgreSQL Database

Open pgAdmin or PostgreSQL command line and run:

```sql
CREATE DATABASE nu_lostandfound;
```

### 2. Initialize Database Schema

Use the provided init.sql file:

```bash
psql -U postgres -d nu_lostandfound -f server/db/init.sql
```

Or manually run the SQL commands in `server/db/init.sql` using pgAdmin.

### 3. Configure Database Connection

Edit `server/.env` with your PostgreSQL credentials:

```
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nu_lostandfound
PORT=5000
```

## Server Setup

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Start the Backend Server

```bash
npm run dev
```

The server will run on `http://localhost:5000`

## Frontend Setup

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Start the Frontend Development Server

```bash
npm run dev
```

The app will run on `http://localhost:5173`

## API Endpoints

### GET All Items

```
GET /api/items
```

### GET Single Item

```
GET /api/items/:id
```

### CREATE Item

```
POST /api/items
Body: {
  "name": "string",
  "description": "string",
  "date": "YYYY-MM-DD",
  "status": "Lost" | "Found"
}
```

### UPDATE Item

```
PUT /api/items/:id
Body: {
  "name": "string",
  "description": "string",
  "date": "YYYY-MM-DD",
  "status": "Lost" | "Found"
}
```

### DELETE Item

```
DELETE /api/items/:id
```

## Features Implemented

✅ PostgreSQL Database Integration
✅ Express.js Backend API
✅ CRUD Operations (Create, Read, Update, Delete)
✅ Item Search Functionality
✅ Modal Form with Add/Edit/Remove modes
✅ Item status tracking (Lost/Found)
✅ Responsive UI with Tailwind CSS

## Troubleshooting

**Port 5000 already in use:**

- Change the PORT in `server/.env`

**Cannot connect to PostgreSQL:**

- Verify PostgreSQL is running
- Check credentials in `.env` file
- Ensure database `nu_lostandfound` exists

**CORS errors:**

- Ensure backend is running on port 5000
- Check CORS configuration in `server/server.js`

## Running Both Servers

Terminal 1 (Backend):

```bash
cd server
npm run dev
```

Terminal 2 (Frontend):

```bash
npm run dev
```

Then open `http://localhost:5173` in your browser.
