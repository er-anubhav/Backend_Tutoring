# PostgreSQL Backend Guide

## 1. Setup
- Ensure PostgreSQL is installed and running.
- Install Node.js dependencies:
  ```bash
  npm install express pg
  ```

## 2. Create Table
- Run the SQL in `students.sql` to create the table:
  ```sql
  CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
  );
  ```

## 3. Backend Code
- See `server.js` for Express API.
- See `db.js` for PostgreSQL connection.

## 4. Test Endpoints
- Use Postman/cURL to test GET/POST `/students` endpoints.
