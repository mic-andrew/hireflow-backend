# HireFlow Backend

Express.js + TypeScript backend API for HireFlow.

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Users
- `GET /api/users` - Get all users (with pagination)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user (rate limited)
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Architecture

See [CLAUDE.md](../CLAUDE.md) for detailed architecture documentation.

### Key Features
- ✅ Input validation with Joi
- ✅ Rate limiting on sensitive endpoints
- ✅ Centralized error handling
- ✅ Type-safe with TypeScript
- ✅ Modular and scalable structure
- ✅ Security headers with Helmet
- ✅ CORS configuration
- ✅ Response compression

## Project Structure

```
backend/
├── src/
│   ├── config/           # Environment configuration
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Express middleware
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── validators/       # Joi schemas
│   ├── types/            # TypeScript types
│   ├── app.ts            # Express app setup
│   └── server.ts         # Server entry point
└── package.json
```

## Environment Variables

```bash
NODE_ENV=development
PORT=3001
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Technologies

- Express.js 4.x
- TypeScript 5.x
- Joi - Input validation
- Helmet - Security headers
- express-rate-limit - Rate limiting
- CORS - Cross-origin resource sharing
- Morgan - HTTP logging
- Compression - Response compression
