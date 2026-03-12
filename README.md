## Employee CRUD API (Node.js, TypeScript, MongoDB)

A simple **CRUD REST API** for managing employees, built with **Node.js**, **TypeScript**, **Express**, **MongoDB (Mongoose)**, and documented with **Swagger UI**.

### Features

- **Tech stack**: Node.js, TypeScript, Express, MongoDB (Mongoose)
- **CRUD operations** on `Employee`
  - **POST**: create employee with limited fields
  - **GET**: list all employees
  - **GET**: list employees by `book_id` (1,2,3,4,5,…)
  - **PUT**: replace an employee document
  - **PATCH**: partially update an employee (single or few fields)
  - **DELETE**: delete an employee
- **Swagger UI** for API docs and request testing

---

### Prerequisites

- **Node.js** (>= 18 recommended)
- **npm**
- **MongoDB** running locally or accessible via connection string

---

### Installation

```bash
git clone <this-repo>
cd Node-Typescript-Mongo-CRUD
npm install
```

---

### Environment configuration

1. Copy the example env file:

```bash
cp .env.example .env
```

2. Edit `.env` as needed:

```env
MONGODB_URI=mongodb://localhost:27017/employee_crud
PORT=3000
```

Make sure MongoDB is running and reachable at `MONGODB_URI`.

---

### Scripts

```bash
# Start in development mode (auto-restart on changes)
npm run dev

# Build TypeScript into dist/
npm run build

# Start from compiled JavaScript
npm start

# Run Jest test suite
npm test
```

The server will run at:

- API base URL: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/api-docs`

---

### Running in Docker

Build the image:

```bash
docker build -t node-typescript-mongo-crud .
```

Run the container (adjust `MONGODB_URI` as needed):

```bash
docker run -p 3000:3000 \
  -e MONGODB_URI="mongodb://host.docker.internal:27017/employee_crud" \
  -e PORT=3000 \
  node-typescript-mongo-crud
```

Then access:

- API base URL: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/api-docs`

---

### API Overview

Base path for all employee endpoints: **`/api/employees`**

#### 1. Health check

- **GET** `/`
- **Description**: Simple text to verify the server is running.

#### 2. Create employee (limited fields)

- **POST** `/api/employees`
- **Description**: Create a new employee with minimal fields.
- **Request body (JSON)**:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "position": "Developer",
  "book_id": 1
}
```

- **Required fields**: `name`, `email`, `book_id`
- **Response**:
  - `201 Created` with the created employee document

#### 3. Get all employees

- **GET** `/api/employees`
- **Description**: Fetch all employees.
- **Response**:
  - `200 OK` with an array of employees

#### 4. Get employees by `book_id`

- **GET** `/api/employees/book/{book_id}`
- **Description**: Fetch employees that share a specific `book_id`.
- **Path params**:
  - `book_id` (integer) – simple ids like `1`, `2`, `3`, `4`, `5`, etc.
- **Responses**:
  - `200 OK` with an array of matching employees
  - `400 Bad Request` if `book_id` is not a number
  - `404 Not Found` if no employees found for that `book_id`

#### 5. Replace an employee (PUT)

- **PUT** `/api/employees/{id}`
- **Description**: Replace the whole employee document.
- **Path params**:
  - `id` – MongoDB ObjectId of the employee
- **Request body (JSON)**:

```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "position": "Updated Position",
  "book_id": 2
}
```

- **Required fields**: `name`, `email`, `book_id`
- **Responses**:
  - `200 OK` with the updated employee
  - `400 Bad Request` if required fields missing
  - `404 Not Found` if employee does not exist

#### 6. Partially update an employee (PATCH)

- **PATCH** `/api/employees/{id}`
- **Description**: Update a subset of fields (e.g. just `position` or `book_id`).
- **Path params**:
  - `id` – MongoDB ObjectId of the employee
- **Request body (JSON)**:

Any subset of:

```json
{
  "name": "New Name",
  "email": "new@example.com",
  "position": "Senior Dev",
  "book_id": 3
}
```

- **Responses**:
  - `200 OK` with the updated employee
  - `404 Not Found` if employee does not exist

#### 7. Delete an employee

- **DELETE** `/api/employees/{id}`
- **Description**: Delete an employee by id.
- **Path params**:
  - `id` – MongoDB ObjectId of the employee
- **Responses**:
  - `204 No Content` on successful deletion
  - `404 Not Found` if employee does not exist

---

### Swagger API Documentation

Swagger UI is available at:

- `http://localhost:3000/api-docs`

There you can:

- Explore all endpoints
- See request/response schemas
- Execute requests directly from the browser

Swagger is configured using:

- `src/swagger.ts` – Swagger setup
- JSDoc annotations in `src/routes/employeeRoutes.ts`

---

### Project structure (simplified)

```text
src/
  config/
    db.ts              # MongoDB connection
  controllers/
    employeeController.ts
  models/
    Employee.ts        # Employee Mongoose model
  routes/
    employeeRoutes.ts  # Express routes with Swagger docs
  swagger.ts           # Swagger setup
  app.ts               # Express app (used by server and tests)
  server.ts            # App entrypoint

.env.example           # Example environment variables
tsconfig.json          # TypeScript configuration
package.json           # Dependencies and scripts
README.md
```

---

### Notes

- The project uses **Mongoose** timestamps, so each employee has `createdAt` and `updatedAt`.
- `email` must be unique in the collection (enforced by the Mongoose schema).
- `book_id` is a simple integer index you can use in different ways depending on your domain.

