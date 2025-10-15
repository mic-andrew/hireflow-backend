# Backend Setup Guide

## Prerequisites

### 1. Install MongoDB

MongoDB is required for the backend to work.

**On macOS:**
```bash
# Install MongoDB using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Verify MongoDB is running
mongosh --eval "db.adminCommand('ping')"
```

**On Ubuntu/Linux:**
```bash
# Install MongoDB
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**On Windows:**
Download and install from: https://www.mongodb.com/try/download/community

### 2. Configure Environment Variables

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Update the `.env` file with your values:
```
MONGODB_URI=mongodb://localhost:27017/hireflow
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**IMPORTANT:** Change `JWT_SECRET` to a strong random string in production!

## Installation

```bash
npm install
```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

## Testing the API

### 1. Health Check
```bash
curl http://localhost:3001/api/health
```

### 2. Register a User
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "isBusinessAccount": false
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Save the `token` from the response for authenticated requests.

### 4. Get Current User (Protected Route)
```bash
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Get All Users (Protected Route)
```bash
curl http://localhost:3001/api/users \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Users (All Protected)
- `GET /api/users` - Get all users with pagination
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Troubleshooting

### MongoDB Connection Error
If you see `MongooseServerSelectionError: connect ECONNREFUSED`, MongoDB is not running.

**Fix:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongodb

# Windows
Start MongoDB from Services or MongoDB Compass
```

### Port Already in Use
If port 3001 is in use, change `PORT` in `.env`:
```
PORT=3002
```

### JWT Errors
Make sure `JWT_SECRET` is set in `.env` and is a strong random string.
