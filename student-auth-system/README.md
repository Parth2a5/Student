# Student Login & Registration System - MERN Stack

A complete full-stack application for student authentication with registration, login, and profile management features.

## Project Structure

```
student-auth-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── studentController.js
│   ├── models/
│   │   └── Student.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── student.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.js
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   ├── components/
│   │   │   └── ProtectedRoute.js
│   │   ├── App.js
│   │   ├── api.js
│   │   └── index.js
│   ├── package.json
│   └── .env
└── README.md
```

## Features

### Backend (Node.js + Express)
- **Student Model**: MongoDB schema with name, email, password (hashed), course, and timestamps
- **Authentication**: JWT-based authentication with token management
- **Security**: Password hashing with bcryptjs
- **API Endpoints**:
  - `POST /api/auth/register` - Register a new student
  - `POST /api/auth/login` - Authenticate student and return JWT token
  - `GET /api/auth/me` - Get current student info (protected)
  - `GET /api/student/profile` - Get student profile (protected)
  - `PUT /api/student/update-password` - Update password (protected)
  - `PUT /api/student/update-course` - Change course (protected)

### Frontend (React)
- **Registration Page**: Form for new student registration
- **Login Page**: Authentication form with email and password
- **Protected Dashboard**: Access-controlled dashboard with:
  - Student profile information
  - Password update form
  - Course change option
  - Logout button
- **Token Management**: JWT stored in localStorage
- **Error Handling**: User-friendly error messages
- **Bootstrap Styling**: Responsive UI with Bootstrap 5

## Installation & Setup

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with MongoDB connection string and JWT secret:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
PORT=5000
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the React development server:
```bash
npm start
```

## Usage

1. **Register**: Navigate to `/register` and create a new student account
2. **Login**: Use registered credentials to login at `/login`
3. **Dashboard**: Access protected dashboard at `/dashboard`
4. **Update Profile**: Change password or course from dashboard tabs
5. **Logout**: Click logout to clear token and return to login page

## API Documentation

### Register Student
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "course": "Computer Science"
}

Response: 201 Created
{
  "message": "Student registered successfully",
  "token": "jwt_token_here",
  "student": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "course": "Computer Science"
  }
}
```

### Login Student
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "student": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "course": "Computer Science"
  }
}
```

### Update Password
```
PUT /api/student/update-password
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "oldPassword": "password123",
  "newPassword": "newPassword123",
  "confirmPassword": "newPassword123"
}

Response: 200 OK
{
  "message": "Password updated successfully"
}
```

### Update Course
```
PUT /api/student/update-course
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "course": "Electronics"
}

Response: 200 OK
{
  "message": "Course updated successfully",
  "student": { ... }
}
```

## Available Courses
- Computer Science
- Electronics
- Mechanical
- Civil
- Electrical
- Other

## Security Features

1. **Password Hashing**: Passwords hashed with bcryptjs before storing in database
2. **JWT Authentication**: Secure token-based authentication
3. **Protected Routes**: Dashboard and API endpoints require valid JWT token
4. **Token Expiration**: JWT tokens expire after 7 days
5. **Error Handling**: No sensitive information exposed in error messages

## Deployment

### Render Deployment

#### Backend:
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set environment variables in Render dashboard
5. Deploy

#### Frontend:
1. Build React app: `npm run build`
2. Create new Static Site on Render
3. Deploy the build folder

### Vercel Deployment

#### Frontend:
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React, React Router, Axios, Bootstrap
- **Security**: bcryptjs, jsonwebtoken
- **Database**: MongoDB
- **Styling**: Bootstrap 5, CSS3

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

MIT
