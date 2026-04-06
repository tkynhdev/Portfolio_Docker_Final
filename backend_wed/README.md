# Portfolio Backend API

Node.js + Express + MongoDB backend for the Portfolio Web App.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill in environment variables
cp .env.example .env

# 3. Start development server
npm run dev

# 4. Start production server
npm start
```

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | — |
| `JWT_SECRET` | Secret key for JWT signing | — |
| `JWT_EXPIRES_IN` | Token expiry | `7d` |
| `CLIENT_URL` | Frontend origin for CORS | `*` |
| `NODE_ENV` | Environment | `development` |

## API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Get current user |

### User Profile
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/users/profile` | Yes | Get own profile |
| PUT | `/api/users/profile` | Yes | Update profile |
| PUT | `/api/users/change-password` | Yes | Change password |
| GET | `/api/users/public/:username` | No | Public portfolio page |

### Projects
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/projects` | No | List all (supports `?search=&tech=&page=&limit=`) |
| GET | `/api/projects/:id` | No | Get single project |
| GET | `/api/projects/user/my` | Yes | Get my projects |
| POST | `/api/projects` | Yes | Create project |
| PUT | `/api/projects/:id` | Yes | Update project |
| DELETE | `/api/projects/:id` | Yes | Delete project |

### Messages
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/messages` | No | Send contact message |
| GET | `/api/messages` | Admin | List all messages |
| PATCH | `/api/messages/:id/read` | Admin | Mark as read |
| DELETE | `/api/messages/:id` | Admin | Delete message |

## Response Format

```json
{
  "success": true,
  "message": "Description of result",
  "data": { }
}
```

## Make a user Admin

Use MongoDB shell or Compass:
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

## Import Postman Collection

Import `portfolio_api.postman_collection.json` into Postman. The Login request auto-saves the token to the `token` collection variable.
