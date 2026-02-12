# Serendib Guide - Backend API

The backend for Serendib Guide is built with Node.js and Express, providing a robust RESTful API to power the frontend application. It handles authentication, data management for users and services, and file uploads.

## ⚙️ Setup & Installation

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Create a `.env` file in the root of the `backend` folder and add the following:

    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/serendib_guide  # Or your MongoDB Atlas URI
    JWT_SECRET=your_super_secret_jwt_key
    ```

4.  **Run the server:**
    *   **Development (with nodemon):**
        ```bash
        npm run dev
        ```
    *   **Production:**
        ```bash
        npm start
        ```
    The server typically runs on `http://localhost:5000`.

## 📂 Directory Structure

*   `controllers/`: Logic for handling API requests.
*   `models/`: Mongoose schemas for MongoDB data (Users, Hotels, Guides, etc.).
*   `routes/`: API route definitions.
*   `middleware/`: Custom middleware (e.g., authentication, error handling).
*   `uploads/`: Directory where uploaded images are stored locally.
*   `server.js`: The entry point of the application.

## 🔌 API Endpoints

All API routes are prefixed with `/api`.

### Authentication (`/api/auth`)
*   `POST /register`: Register a new user (Traveler, Hotel, Guide, Driver).
*   `POST /login`: Authenticate a user and receive a JWT.
*   `GET /me`: Get the current authenticated user's profile.

### Users (`/api/users`)
*   `GET /`: Get all users (Admin only).
*   `GET /:id`: Get a specific user by ID.
*   `PUT /:id`: Update user profile data.

### Hotels (`/api/hotels`)
*   `GET /`: List all hotels with optional filters.
*   `POST /`: Create a new hotel listing (Hotel role only).
*   `GET /:id`: Get details of a specific hotel.
*   `PUT /:id`: Update a hotel listing.
*   `DELETE /:id`: Delete a hotel listing.

### Guides (`/api/guides`)
*   `GET /`: List all tour guides.
*   `POST /`: Create a guide profile (Guide role only).
*   `GET /:id`: Get details of a specific guide.
*   `PUT /:id`: Update guide profile.

### Drivers (`/api/drivers`)
*   `GET /`: List all drivers.
*   `POST /`: Register as a driver (Driver role only).
*   `GET /:id`: Get details of a specific driver.
*   `PUT /:id`: Update driver profile.

### Bookings (`/api/bookings`)
*   `POST /`: Create a new booking.
*   `GET /my-bookings`: Get bookings for the logged-in user.
*   `PUT /:id/status`: Update booking status (e.g., confirm, cancel).

### Travel Feed (`/api/posts`)
*   `GET /`: Get all travel feed posts.
*   `POST /`: Create a new post with images.
*   `PUT /:id/like`: Like a post.
*   `POST /:id/comment`: Add a comment to a post.

### Reviews (`/api/reviews`)
*   `POST /`: specific review for a service.
*   `GET /:serviceId`: Get reviews for a specific service.

## 🔒 Security

*   **JWT Authentication**: Most endpoints require a valid Bearer token in the `Authorization` header.
*   **Password Hashing**: User passwords are securely hashed using `bcryptjs`.
*   **Input Validation**: Requests are validated using `express-validator`.
