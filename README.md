# Library Management System (LMS)

A complete MERN stack Library Management System with authentication, admin panel, and user panel.

## Features

### Authentication
- Login for Admin and Users
- Registration for new users
- Protected routes

### Admin Panel
- Manage Users (CRUD)
- Manage Books (CRUD)
- Manage Categories (CRUD)
- Manage Borrowed Books (Assign/Return)
- Search functionality in all management components

### User Panel
- View borrowed books
- View profile details

## Tech Stack

- **Frontend:** React.js, React Router, Context API, Bootstrap
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT

## Default Credentials

### Admin
- Email: `admin@amroli.com`
- Password: `admin1`

### User
- Email: `user@amroli.com`
- Password: `user1`

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/lms
   JWT_SECRET=your_jwt_secret_here
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```

### Running the Application

1. Ensure MongoDB is running on localhost:27017
2. Start the backend server (from backend directory): `npm start`
3. Start the frontend server (from frontend directory): `npm start`
4. Open your browser and go to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Users (Admin only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Books
- `GET /api/books` - Get all books
- `POST /api/books` - Create book (Admin)
- `PUT /api/books/:id` - Update book (Admin)
- `DELETE /api/books/:id` - Delete book (Admin)

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Borrowed Books
- `GET /api/borrowed` - Get all borrowed books (Admin)
- `GET /api/borrowed/my` - Get user's borrowed books
- `POST /api/borrowed` - Assign book to user (Admin)
- `PUT /api/borrowed/:id/return` - Return book (Admin)

## Database Schema

### User
- name: String
- email: String (unique)
- password: String (hashed)
- role: String (admin/user)

### Book
- title: String
- author: String
- category: ObjectId (ref: Category)
- isbn: String
- available: Boolean

### Category
- name: String (unique)

### BorrowedBook
- user: ObjectId (ref: User)
- book: ObjectId (ref: Book)
- issueDate: Date
- returnDate: Date
- status: String (issued/returned)

## Project Structure

```
lms/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Book.js
│   │   ├── Category.js
│   │   └── BorrowedBook.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── books.js
│   │   ├── categories.js
│   │   └── borrowed.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── UserDashboard.js
│   │   │   ├── admin/
│   │   │   │   ├── ManageUsers.js
│   │   │   │   ├── ManageBooks.js
│   │   │   │   ├── ManageCategories.js
│   │   │   │   └── ManageBorrowed.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the Sutex Bank College students.
