# REST API for User Management

A REST API built with Node.js and Express, following the controller/routes pattern, supporting full CRUD operations on an in-memory list of users.

## Description

This project demonstrates core backend development concepts using Express.js: defining REST routes for each HTTP verb (GET, POST, PUT, DELETE), separating route definitions from business logic using the **controller pattern**, and returning consistent JSON responses with appropriate HTTP status codes. Data is stored in-memory for simplicity, so the API runs immediately without any database setup.

## Technologies
- Node.js
- Express.js

## Project Structure
```
user-management-api/
├── controllers/
│   └── userController.js   # Business logic for each route
├── routes/
│   └── userRoutes.js       # Maps HTTP verbs/paths to controller functions
├── models/
│   └── userModel.js        # In-memory data store + data access functions
├── server.js                # App entry point, middleware, route mounting
└── package.json
```

## How to Run

1. Install dependencies:
   ```
   npm install
   ```

2. Start the server:
   ```
   npm start
   ```
   (or `npm run dev` if you have nodemon installed, for auto-restart on changes)

3. The server runs at `http://localhost:5000`

4. Test routes using Postman, curl, or your browser (for GET routes).

## API Endpoints

| Method | Endpoint           | Description              | Body (JSON)                          |
|--------|---------------------|---------------------------|----------------------------------------|
| GET    | `/api/users`        | Get all users              | -                                       |
| GET    | `/api/users/:id`    | Get a single user by ID    | -                                       |
| POST   | `/api/users`        | Create a new user          | `{ "name": "...", "email": "...", "age": 25 }` |
| PUT    | `/api/users/:id`    | Update an existing user    | `{ "name": "...", "age": 30 }` (partial updates supported) |
| DELETE | `/api/users/:id`    | Delete a user               | -                                       |

### Example: Create a user
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Hamza Tariq", "email": "hamza@example.com", "age": 27}'
```

### Example response
```json
{
  "success": true,
  "data": { "id": 4, "name": "Hamza Tariq", "email": "hamza@example.com", "age": 27 }
}
```

### Error responses
- `400` – missing required fields (name/email) on create
- `404` – user with the given ID doesn't exist

## Learning Outcomes Demonstrated
- **Express routing**: GET, POST, PUT, DELETE routes defined in `userRoutes.js`
- **Controller pattern**: all logic lives in `userController.js`, separate from routing and data access
- **REST principles**: resource-based URLs (`/api/users`, `/api/users/:id`), correct use of HTTP verbs and status codes, consistent JSON response shape

## Notes
- Data resets every time the server restarts (in-memory only).
- To connect a real database (e.g. MongoDB with Mongoose), only `models/userModel.js` needs to change — the controller and routes stay the same.
