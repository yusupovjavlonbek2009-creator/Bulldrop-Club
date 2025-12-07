# Bulldrop Backend Server

A comprehensive Node.js/Express backend for the Bulldrop cryptocurrency gaming platform. Features user authentication, case management, case opening mechanics, and leaderboard tracking.

## Features

✅ **User Authentication**
- Register with email and password
- JWT-based login
- Profile management
- Bitcoin balance tracking

✅ **Case Management**
- Multiple case categories (Samurai, Free Keys, Cinema Legends, Kings of the Road, Anime, Treasures)
- Rarity-based item distribution
- Weighted item selection on case opening
- Case history tracking

✅ **Gaming Mechanics**
- Open cases with random item rewards
- Profit/loss calculation
- User earnings tracking
- Leaderboard rankings

✅ **Database**
- MongoDB integration
- Mongoose schemas for data validation
- Sample data seeding

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5.2.1
- **Database:** MongoDB with Mongoose 9.0.1
- **Authentication:** JWT (jsonwebtoken 9.0.3)
- **Security:** bcryptjs 3.0.3 for password hashing
- **CORS:** Enabled for cross-origin requests
- **Environment:** dotenv for configuration

## Project Structure

```
backend/
├── models/              # Mongoose schemas
│   ├── User.js         # User model with Bitcoin balance
│   ├── Case.js         # Case model with items
│   └── Opening.js      # Case opening records
├── routes/             # API endpoints
│   ├── auth.js         # Authentication endpoints
│   ├── cases.js        # Case CRUD endpoints
│   └── openings.js     # Case opening & leaderboard
├── middleware/         # Express middleware
│   └── auth.js         # JWT authentication
├── server.js           # Express server setup
├── seed.js             # Database seeding script
├── .env                # Environment variables
├── package.json        # Dependencies
└── API_DOCUMENTATION.md # Complete API docs
```

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bulldrop
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

3. Ensure MongoDB is running on your machine

4. (Optional) Seed database with sample data:
```bash
node seed.js
```

## Running the Server

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server will start on `http://localhost:5000`

## API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `POST /api/auth/deposit` - Deposit Bitcoin (protected)
- `POST /api/auth/withdraw` - Withdraw Bitcoin (protected)

### Cases
- `GET /api/cases` - Get all cases
- `GET /api/cases/category/:category` - Get cases by category
- `GET /api/cases/:id` - Get single case
- `POST /api/cases` - Create case (protected)

### Openings
- `POST /api/openings/open` - Open a case (protected)
- `GET /api/openings/history` - Get user's opening history (protected)
- `GET /api/openings/leaderboard` - Get top 10 players

See `API_DOCUMENTATION.md` for detailed endpoint documentation.

## Sample Data

After running `node seed.js`, you'll have:
- 5 sample users with different Bitcoin balances
- 6 case categories with various items
- Weighted probability system for item drops

### Sample User Credentials:
```
Email: cryptoking@bulldrop.club
Password: password123
```

## Database Schema

### User
```javascript
{
  username: String,
  email: String (unique),
  password: String (hashed),
  bitcoinBalance: Number,
  totalEarnings: Number,
  rank: Number,
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Case
```javascript
{
  name: String,
  emoji: String,
  category: String,
  price: Number,
  rarity: String,
  items: [{
    name: String,
    rarity: String,
    probability: Number,
    value: Number
  }],
  description: String,
  createdAt: Date
}
```

### Opening
```javascript
{
  userId: ObjectId (ref: User),
  caseId: ObjectId (ref: Case),
  itemWon: Object,
  costPerOpen: Number,
  profit: Number,
  status: String,
  openedAt: Date
}
```

## Security Features

- **Password Hashing:** bcryptjs with salt rounds
- **JWT Tokens:** Secure token-based authentication
- **CORS:** Configured for safe cross-origin requests
- **Input Validation:** Basic validation on all endpoints
- **Error Handling:** Centralized error handling middleware

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/bulldrop` |
| `JWT_SECRET` | JWT signing secret | `your_secret_key` |
| `NODE_ENV` | Environment | `development` or `production` |

## Development

### Adding a New Route
1. Create route file in `routes/`
2. Import in `server.js`
3. Add middleware as needed

### Adding a New Model
1. Create model file in `models/`
2. Define schema with validation
3. Use in routes and middleware

### Debugging
The server logs all major operations. Monitor terminal output for:
- MongoDB connection status
- API request/response logs
- Error messages

## Next Steps

- Integrate with frontend (update API base URL)
- Add mini-games endpoints
- Implement payment gateway for Bitcoin deposits
- Add admin panel for case management
- Implement real-time updates with WebSockets
- Add rate limiting and request validation
- Set up comprehensive error logging

## License

ISC
