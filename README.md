# ToDo API – Express.js

A simple ToDo REST API built with Express.js, featuring JWT authentication, modular routes & services, and in-memory data storage (no database required). Secrets and credentials are securely managed with a `.env` file.

## Project Structure

/todo-app  
  |-- app.js  
  |-- .env  
  |-- routes/  
      |-- todos.js  
      |-- auth.js  
  |-- services/  
      |-- todoService.js  
  |-- middleware/  
      |-- auth.js  
  |-- package.json  
  |-- README.md  

## Setup & Installation

1. **Clone the repository**
   ```
   git clone https://github.com/otakuict/todo-api-ai.git
   cd todo-api-ai
   ```

2. **Install dependencies**
    ```sh
    npm install
    ```

3. **Create a `.env` file** in the project root:
    ```
    JWT_SECRET=your_super_secret_jwt
    AUTH_USER=your_username
    AUTH_PASS=your_password
    ```

4. **Start the server**

    For production:
    ```sh
    npm start
    ```

    For development (auto-restart with nodemon):
    ```sh
    npm run dev
    ```

5. The API runs at: `http://localhost:3000/`

## Authentication

All `/todos` endpoints are protected with JWT.

### 1. Login to get a token

**Request:**
```sh
curl -X POST http://localhost:3000/auth/login   -H "Content-Type: application/json"   -d '{"username": "your_username", "password": "your_password"}'
```

**Response:**
```json
{"token": "<JWT_TOKEN>"}
```

### 2. Use your JWT for all /todos requests

Add this header to every request:  
`Authorization: Bearer <JWT_TOKEN>`

---

## API Endpoints & Example Requests

### Get All Todos

```sh
curl -X GET http://localhost:3000/todos   -H "Authorization: Bearer <JWT_TOKEN>"
```

### Get a Single Todo

```sh
curl -X GET http://localhost:3000/todos/1   -H "Authorization: Bearer <JWT_TOKEN>"
```

### Create a Todo

```sh
curl -X POST http://localhost:3000/todos   -H "Authorization: Bearer <JWT_TOKEN>"   -H "Content-Type: application/json"   -d '{"title": "Buy milk"}'
```

### Update a Todo

```sh
curl -X PUT http://localhost:3000/todos/1   -H "Authorization: Bearer <JWT_TOKEN>"   -H "Content-Type: application/json"   -d '{"title": "Buy eggs", "completed": true}'
```

### Delete a Todo

```sh
curl -X DELETE http://localhost:3000/todos/1   -H "Authorization: Bearer <JWT_TOKEN>"
```

---

## Tech Stack

- Node.js
- Express.js
- jsonwebtoken
- dotenv
- nodemon (development)

## Development Notes

- All data is stored in memory. **Restarting the server will clear all todos.**
- To change the user or JWT secret, update your `.env` file.

## Warning

This project is for educational/demo use. For production, implement proper password storage (e.g., bcrypt), error handling, logging, and use a real database.

## License

MIT
