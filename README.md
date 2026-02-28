## **backend/.env.example**
DB=mongodb://localhost:27017/sql-platform
PORT=5000
JWT_SECRET_KEY=vyufyghjmasjgukgjw869hjjbjky89y9832bjhggyugjsm
GEMINI_API_KEY=your_openai_api_key
DATABASE_URL=your postgree urll

## **frontend/.env.example**
VITE_API_BASE_URL=http://localhost:5000

## **SQL Practice Platform

## ** Users can:

1.View SQL assignments

2.See pre-loaded PostgreSQL schema and sample data

3.Write and execute SQL queries

4.Get intelligent hints (LLM-powered)

5.View real-time query results

## **Tech Stack

## **Frontend

React (Vite)
React Router
Axios
Monaco Editor
Vanilla CSS
Backend
Node.js
Express.js
MongoDB (Assignment Metadata)
PostgreSQL (SQL Execution Engine)
JWT Authentication
OpenAI API (Hint System)

## **Architecture Overview

MongoDB stores:
Problem title
Description
Expected query
Difficulty
Associated tables
PostgreSQL stores:
Actual relational tables
Schema
Sample data
Executes user queries
Backend acts as a secure bridge between frontend and database.

## ** Data Flow Diagram 
User
  |
  | 1. Request Assignment
  v
Frontend (React)
  |
  | 2. GET /api/assignments/:id
  v
Backend (Express)
  |
  | 3. Fetch Metadata from MongoDB
  | 4. Fetch Schema + Sample Data from PostgreSQL
  v
Frontend renders:
  - Description
  - Schema
  - Sample Data
  - SQL Editor
  |
  | 5. User runs query
  v
Backend /api/execute
  |
  | 6. Execute query in PostgreSQL
  | 7. Compare with expected query result
  v
Frontend displays:
  - Result Table
  - Correct / Incorrect
  |
  | 8. User clicks "Get Hint"
  v
Backend /api/hint
  |
  | 9. Send prompt to OpenAI
  v
Frontend displays Hint

## **Installation & Setup
 ## ** 1. Clone Repository
git clone https://github.com/yourusername/sql-practice-platform.git
cd sql-practice-platform
## ** 2. Setup Backend
cd backend
npm install
cp .env.example .env

Update .env with your credentials.

Start server:

npm run dev
## ** 3. Setup Frontend
cd frontend
npm install
cp .env.example .env
npm run dev