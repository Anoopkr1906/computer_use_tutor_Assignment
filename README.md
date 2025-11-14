# Calendar Application with Authentication

A full-stack calendar application with user authentication built with React, Node.js, Express, MongoDB, and JWT.

## Features

### Authentication System
- **User Registration & Login** - Secure user authentication with JWT tokens
- **Password Hashing** - Passwords are securely hashed using bcrypt
- **Protected Routes** - Calendar features are only accessible to authenticated users
- **Persistent Sessions** - Automatic login with stored JWT tokens
- **User-specific Events** - Each user can only see and manage their own events

### Calendar Features
- **Multiple Views** - Month, Week, and Day views
- **Event Management** - Create, read, update, and delete events
- **Event Colors** - Color-coded events for better organization
- **Responsive Design** - Works on desktop and mobile devices
- **Real-time Updates** - Events sync across all views

## Tech Stack

### Frontend
- **React** - UI framework
- **Redux Toolkit** - State management
- **React Router** - Navigation and routing
- **CSS3** - Styling with modern CSS features

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## Project Structure

```
surajSir/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── eventController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Event.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── eventRoutes.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── db/
│   │   ├── connection.js
│   │   └── events.js
│   └── index.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── CalendarApp.jsx
    │   │   ├── CalendarHeader.jsx
    │   │   ├── MonthView.jsx
    │   │   ├── WeekView.jsx
    │   │   ├── DayView.jsx
    │   │   └── EventModal.jsx
    │   ├── store/
    │   │   ├── slices/
    │   │   │   ├── authSlice.js
    │   │   │   └── calendarSlice.js
    │   │   └── store.js
    │   ├── services/
    │   │   ├── authApi.js
    │   │   └── api.js
    │   └── App.jsx
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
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
   ```env
   MONGODB_URI=mongodb://localhost:27017/calendar
   PORT=3000
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   NODE_ENV=development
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

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5175`

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - Logout user

### Event Routes (Protected)
- `GET /api/events` - Get all events for authenticated user
- `GET /api/events/:id` - Get event by ID
- `GET /api/events/date/:date` - Get events for specific date
- `POST /api/events` - Create new event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

## Authentication Flow

1. **Registration**: Users create an account with name, email, and password
2. **Login**: Users authenticate with email and password
3. **Token Generation**: Server generates JWT token upon successful authentication
4. **Token Storage**: Frontend stores JWT token in localStorage
5. **Protected Routes**: All calendar routes require valid JWT token
6. **Automatic Authentication**: App checks for existing token on load
7. **Logout**: Token is removed from localStorage

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for secure cross-origin requests
- **Error Handling**: Comprehensive error handling and logging

## Usage

1. **Register/Login**: Start by creating an account or logging in
2. **Navigate Calendar**: Use the view switcher to change between Month, Week, and Day views
3. **Create Events**: Click on any date/time slot to create a new event
4. **Manage Events**: Click on existing events to view, edit, or delete them
5. **Navigation**: Use the navigation buttons to move between dates
6. **Today Button**: Quickly return to the current date

## Development

### Adding New Features
1. Backend: Add routes, controllers, and models as needed
2. Frontend: Create components and update Redux slices
3. Authentication: Ensure new routes are protected if necessary

### Testing Authentication
- Test registration with valid/invalid data
- Test login with correct/incorrect credentials
- Verify protected routes reject unauthenticated requests
- Check token persistence across page reloads

## Deployment

### Backend Deployment
- Set production environment variables
- Use MongoDB Atlas for cloud database
- Deploy to services like Heroku, Railway, or AWS

### Frontend Deployment
- Build the React app: `npm run build`
- Deploy to services like Netlify, Vercel, or AWS S3
- Update API URLs for production environment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
