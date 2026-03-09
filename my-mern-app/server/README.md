# Server Documentation

## Overview
This is the server-side of the MERN stack application. It is built using Node.js and Express, and it connects to a MongoDB database to handle data storage and retrieval.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local or cloud instance)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the server directory:
   ```
   cd my-mern-app/server
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Configuration
- Update the database connection settings in `src/config/database.js` to point to your MongoDB instance.

### Running the Server
To start the server, run:
```
npm start
```
The server will be running on `http://localhost:5000` by default.

## API Endpoints
- **POST /api/users**: Create a new user.
- **GET /api/users**: Retrieve all users.
- **GET /api/users/:id**: Retrieve a user by ID.

## Testing
You can use tools like Postman or Insomnia to test the API endpoints.

## License
This project is licensed under the MIT License.