# Personal Expense Tracker API

A RESTful API built with Node.js, Express.js, and PostgreSQL to manage personal expenses. The application supports creating, retrieving, updating, and deleting expense records with input validation and structured error handling.

## Features

- Create new expense records
- Retrieve all expenses
- Retrieve an expense by ID
- Update existing expenses
- Delete expenses
- Validate incoming request data
- Handle invalid IDs and missing records
- Use parameterized SQL queries to prevent SQL injection
- Store expense data in PostgreSQL

## Tech Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** PostgreSQL
- **Database Driver:** node-postgres (`pg`)
- **Environment Variables:** dotenv

## Database Schema

The application uses a PostgreSQL database named `expense_tracker` with an `expenses` table.

| Column | Data Type | Constraints |
|---|---|---|
| id | INTEGER | Primary Key, Auto-generated |
| title | VARCHAR(100) | NOT NULL |
| amount | NUMERIC(10,2) | NOT NULL, CHECK (amount > 0) |
| category | VARCHAR(50) | NOT NULL |

### Database Setup

1. Create a PostgreSQL database:

```sql
CREATE DATABASE expense_tracker;
```

2. Connect to the database:

```sql
\c expense_tracker
```

3. Create the expenses table:

```sql
CREATE TABLE expenses (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    amount NUMERIC(10,2) NOT NULL CHECK (amount > 0),
    category VARCHAR(50) NOT NULL
);
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd expense-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure your PostgreSQL connection details:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=expense_tracker
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
```

### 4. Start the application

For normal execution:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The server runs at:

`http://localhost:3000`

## API Endpoints

Base URL: `http://localhost:3000/api/expenses`

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/` | Retrieve all expenses | 200 |
| GET | `/:id` | Retrieve an expense by ID | 200 |
| POST | `/` | Create a new expense | 201 |
| PUT | `/:id` | Update an existing expense | 200 |
| DELETE | `/:id` | Delete an expense | 200 |

### 1. Get All Expenses

**GET** `/api/expenses`

Returns all expense records, ordered by ID in descending order.

### 2. Get Expense by ID

**GET** `/api/expenses/:id`

Example:

`GET /api/expenses/1`

Returns the expense with the specified ID.

### 3. Create an Expense

**POST** `/api/expenses`

Request Body:

```json
{
  "title": "Lunch",
  "amount": 180,
  "category": "Food"
}
```

### 4. Update an Expense

**PUT** `/api/expenses/:id`

Example:

`PUT /api/expenses/1`

Request Body:

```json
{
  "title": "Dinner",
  "amount": 220,
  "category": "Food"
}
```

### 5. Delete an Expense

**DELETE** `/api/expenses/:id`

Example:

`DELETE /api/expenses/1`

Deletes the expense with the specified ID and returns the deleted record.

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request data or ID |
| 404 | Expense not found |
| 500 | Internal server error |

## Input Validation

- Title must be a non-empty string with a maximum length of 100 characters.
- Amount must be a positive, finite number.
- Category must be a non-empty string with a maximum length of 50 characters.
- Expense IDs must be positive integers.

## Docker Setup

The application can also run using Docker and Docker Compose.

### Prerequisites

- Docker Desktop
- Docker Compose

### Configuration

Create a `.env.docker` file in the project root:

```env
POSTGRES_DB=expense_tracker
POSTGRES_USER=expense_user
POSTGRES_PASSWORD=your_local_password
```

### Build and start containers

```bash
docker compose --env-file .env.docker up --build -d
```

### Verify running containers

```bash
docker compose --env-file .env.docker ps
```

### Access the API

`http://localhost:3000`

### View application logs

```bash
docker compose --env-file .env.docker logs api
```

### Stop containers

```bash
docker compose --env-file .env.docker down
```

Database records are preserved through a named Docker volume named `postgres_data`, even when containers are removed and recreated.

**Note:** Do not commit `.env.docker` or other files containing actual credentials to GitHub.

# Expense Tracker

A full-stack expense tracker built with React, Express, and PostgreSQL.

## Features
- Add, edit, delete, and search expenses
- Dashboard with total spent, expense count, and top category
- Data stored in PostgreSQL

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express
- **Database:** PostgreSQL (Docker optional)

## Getting Started

### 1. Database
Create the table by running `src/database/init.sql` against your database.

### 2. Backend
    cd expense-tracker-backend   # or the backend folder
    cp .env.example .env         # fill in your DB settings
    npm install
    npm run dev                  # http://localhost:3000

### 3. Frontend
    cd expense-tracker-frontend
    npm install
    npm run dev                  # http://localhost:5173

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses | List all expenses |
| GET | /api/expenses/:id | Get one expense |
| POST | /api/expenses | Create an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Screenshots
_Add 2 screenshots: the dashboard and the expenses page._