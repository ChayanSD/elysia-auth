# Elysia Auth

A modern authentication API built with [Elysia.js](https://elysiajs.com/) and [Better Auth](https://www.better-auth.com/), featuring PostgreSQL database integration with Drizzle ORM.

## Features

- 🚀 **Fast Runtime**: Built on Bun runtime for exceptional performance
- 🔐 **Authentication**: Complete auth system with email/password login
- 🗄️ **Database**: PostgreSQL with Drizzle ORM for type-safe queries
- 📚 **API Documentation**: Auto-generated OpenAPI/Swagger documentation
- 🐳 **Docker Support**: Easy database setup with Docker Compose
- 🔒 **Security**: Password hashing, session management, and secure cookies
- 📝 **Type Safety**: Full TypeScript support with Zod validation

## Tech Stack

- **Framework**: [Elysia.js](https://elysiajs.com/)
- **Runtime**: [Bun](https://bun.sh/)
- **Authentication**: [Better Auth](https://www.better-auth.com/)
- **Database**: PostgreSQL
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Validation**: [Zod](https://zod.dev/)
- **API Docs**: OpenAPI 3.0

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/docs/installation) installed
- [Docker](https://docs.docker.com/get-docker/) and Docker Compose

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd elysia-auth
```

2. Install dependencies:
```bash
bun install
```

3. Set up the database:
```bash
docker-compose up -d
```

4. Generate database schema:
```bash
bun run db:generate
```

5. Run database migrations:
```bash
bun run db:migrate
```

6. Start the development server:
```bash
bun run dev
```

The API will be available at `http://localhost:3000`

## API Documentation

Once the server is running, visit `http://localhost:3000/openapi` to view the interactive API documentation powered by OpenAPI.

## Authentication

The API uses Better Auth for authentication with the following features:

- Email and password authentication
- Automatic sign-in after registration
- Session management with 7-day expiration
- Secure cookie-based sessions with 5-minute cache

### Auth Endpoints

All authentication endpoints are available under `/auth`:

- `POST /auth/sign-up` - Register a new user
- `POST /auth/sign-in` - Sign in with email/password
- `POST /auth/sign-out` - Sign out current user
- `GET /auth/session` - Get current session info

## API Endpoints

### Public Endpoints

- `GET /` - Health check endpoint

### Protected Endpoints

- `GET /user/:id` - Get user information (requires authentication)

## Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://postgres:Admin123@localhost:5432/better-auth
BETTER_AUTH_SECRET=your-secret-key-here
BETTER_AUTH_URL=http://localhost:3000
```

## Database Schema

The application uses the following database tables:

- **users**: User accounts
- **accounts**: Authentication accounts (email/password)
- **sessions**: User sessions
- **verifications**: Email verification tokens

## Development

### Available Scripts

- `bun run dev` - Start development server with hot reload
- `bun run db:generate` - Generate database migrations from schema
- `bun run db:migrate` - Apply database migrations

### Project Structure

```
src/
├── auth.ts              # Better Auth configuration
├── env.ts               # Environment validation
├── index.ts             # Main application entry point
├── database/
│   ├── client.ts        # Database connection
│   ├── schema/          # Database schemas
│   └── migrations/      # Database migrations
└── http/
    └── plugins/
        └── better-auth.ts # Elysia plugin for Better Auth
```

## Deployment

1. Build for production:
```bash
bun build src/index.ts
```

2. Set up production database and environment variables

3. Run the application:
```bash
bun run dist/index.js
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests (if available)
5. Submit a pull request

## License

This project is licensed under the MIT License.