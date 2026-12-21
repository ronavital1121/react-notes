# React Notes Platform

A full-stack web application for creating, managing, and organizing notes with user authentication.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Note Management**: Create, read, update, and delete notes
- **Responsive Design**: Modern UI that works on desktop and mobile
- **Pagination**: Efficient handling of large note collections
- **Notifications**: User-friendly feedback system
- **JWT Authentication**: Secure token-based authentication

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API communication
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

### Testing
- **Jest** - Unit and integration testing
- **Playwright** - End-to-end testing
- **Supertest** - API testing

## 📁 Project Structure

```
react-notes/
├── backend/                 # Backend server
│   ├── config/             # Database configuration
│   ├── controllers/        # Request handlers
│   ├── middlewares/        # Express middlewares
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   ├── tests/              # Backend tests
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   └── server.ts           # Server entry point
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   ├── assets/         # Static assets
│   │   └── App.tsx         # Main application component
│   ├── playwright-tests/   # E2E tests
│   └── public/             # Public assets
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ronavital1121/react-notes.git
   cd react-notes
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**

   Create a `.env` file in the backend directory:
   ```env
   PORT=3001
   MONGO_URI=mongodb://localhost:27017/notesDB
   JWT_SECRET=your-secret-key-here
   NODE_ENV=dev
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The server will start on `http://localhost:3001`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### E2E Tests
```bash
cd frontend
npx playwright test
```

## 📚 API Endpoints

### Authentication
- `POST /login` - User login
- `POST /users` - User registration

### Notes
- `GET /notes` - Get all notes (with pagination)
- `POST /notes` - Create a new note
- `PUT /notes/:id` - Update a note (author only)
- `DELETE /notes/:id` - Delete a note (author only)

## 🔧 Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run clean` - Clean dependencies

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run Playwright tests
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
