# ritik-facebook

## Tech Stack
- Node.js (Express 5)
- MongoDB with Mongoose ODM
- JSON Web Tokens for auth
- Multer for file uploads
- Zod for request validation
- Morgan for HTTP logging
- dotenv for configuration management

## Folder Structure
```
server/
├── server.js                 # Application entrypoint
├── package.json
├── src/
│   ├── config/               # Database and logger configuration
│   ├── controllers/          # Route handlers (thin layer delegating to services)
│   ├── lib/
│   │   ├── errors/           # Shared error utilities (AppError, etc.)
│   │   └── validation/       # Zod schemas and validation helper
│   ├── middlewares/          # Express middlewares
│   ├── models/               # Mongoose models
│   ├── routes/               # Route definitions
│   ├── services/             # Business logic
│   └── utils/                # Shared helpers (tokens, hashing, responses)
└── uploads/                  # Stored media assets
```

