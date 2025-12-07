# Bulldrop Backend Setup Guide

## Prerequisites

Before starting, ensure you have:
- **Node.js** v14+ installed
- **MongoDB** running locally (or connection string for cloud MongoDB)
- **npm** or **yarn** package manager

## Step-by-Step Setup

### 1. Navigate to Backend Directory
```bash
cd "d:\My Works\Bulldrop vip Fronted\backend"
```

### 2. Create Environment File
Create a `.env` file in the backend root:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bulldrop
JWT_SECRET=bulldrop_super_secret_key_change_in_production
NODE_ENV=development
```

### 3. Install Dependencies
```bash
npm install
```

This installs:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT auth
- `dotenv` - Environment variables
- `cors` - Cross-origin requests
- `nodemon` - Auto-restart on file changes

### 4. Start MongoDB

**On Windows:**
```bash
# If MongoDB is installed as a service, it should auto-start
# Or start manually:
mongod
```

**On Mac:**
```bash
brew services start mongodb-community
```

**Or use MongoDB Atlas (Cloud):**
Replace `MONGODB_URI` in `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bulldrop
```

### 5. Seed Database (Optional)
Add sample data for testing:
```bash
node seed.js
```

This creates:
- 5 test users
- 6 case categories
- Sample data for development

### 6. Start Development Server
```bash
npm run dev
```

Expected output:
```
Connected to MongoDB
Server running on port 5000
```

Visit: `http://localhost:5000/api/health`

Should return: `{ "status": "Server is running" }`

---

## Quick Start Test

### 1. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test@123",
    "confirmPassword": "Test@123"
  }'
```

Copy the returned `token`.

### 2. Get Your Profile
```bash
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 3. Get All Cases
```bash
curl http://localhost:5000/api/cases
```

### 4. Get Leaderboard
```bash
curl http://localhost:5000/api/openings/leaderboard
```

---

## Connecting Frontend to Backend

In your React frontend (`src/api.js` or similar):

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  return response.json();
};

// Usage:
// const cases = await apiCall('/cases');
// const user = await apiCall('/auth/profile');
```

---

## Common Issues & Solutions

### Issue: MongoDB Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Try MongoDB Atlas (cloud) instead

### Issue: Port Already in Use
```
Error: listen EADDRINUSE :::5000
```

**Solution:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID):
taskkill /PID <PID> /F

# Or change PORT in .env
```

### Issue: JWT Token Expired
```
Error: jwt expired
```

**Solution:**
- Token expires after 7 days (set in `routes/auth.js`)
- User needs to login again to get new token
- To extend: Change `expiresIn: '7d'` to a longer duration

### Issue: CORS Errors
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solution:**
- CORS is already enabled in `server.js`
- Ensure frontend requests include proper headers
- Check frontend is on different port than backend

---

## File Structure Explanation

```
backend/
├── models/              # Database schemas
│   ├── User.js         # { username, email, password, bitcoinBalance, etc }
│   ├── Case.js         # { name, emoji, category, price, items, etc }
│   └── Opening.js      # { userId, caseId, itemWon, profit, etc }
│
├── routes/             # API endpoint handlers
│   ├── auth.js         # /register, /login, /profile, /deposit, /withdraw
│   ├── cases.js        # /cases endpoints (list, get, create)
│   └── openings.js     # /open, /history, /leaderboard
│
├── middleware/         # Express middleware
│   └── auth.js         # JWT verification for protected routes
│
├── server.js           # Main Express app configuration
├── seed.js             # Database initialization script
├── .env                # Environment variables (local)
├── .gitignore          # Files to ignore in git
├── package.json        # Dependencies & scripts
├── README.md           # Backend documentation
└── API_DOCUMENTATION.md # Detailed API reference
```

---

## Database Structure

### Collections Created:

1. **users** - User accounts with Bitcoin balances
2. **cases** - Gaming cases with loot tables
3. **openings** - History of case openings

### Accessing MongoDB Directly:

```bash
# Open MongoDB shell
mongosh

# Show databases
show dbs

# Use bulldrop database
use bulldrop

# Show collections
show collections

# View users
db.users.find()

# View cases
db.cases.find()

# View specific user
db.users.findOne({ username: "CryptoKing" })
```

---

## Production Deployment

### Before Going Live:

1. **Change JWT_SECRET:**
   ```
   JWT_SECRET=generate_a_random_complex_string
   ```

2. **Use Production MongoDB:**
   ```
   MONGODB_URI=mongodb+srv://prod_user:prod_pass@prod-cluster.mongodb.net/bulldrop
   ```

3. **Set NODE_ENV:**
   ```
   NODE_ENV=production
   ```

4. **Add validation & rate limiting:**
   - Install `express-validator`
   - Install `express-rate-limit`

5. **Enable HTTPS:**
   - Use environment-based configuration
   - Set secure cookie flags

6. **Deploy to:**
   - Heroku
   - AWS
   - DigitalOcean
   - Railway.app
   - Render.com

### Deployment Example (Heroku):
```bash
heroku create bulldrop-backend
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongo_uri
git push heroku main
```

---

## Monitoring & Logs

Check server logs in development:
```bash
# Logs appear in terminal when running:
npm run dev
```

Key log messages:
- ✅ "Connected to MongoDB" - Database connection successful
- ✅ "Server running on port 5000" - Server started
- ⚠️ "MongoDB connection error" - Connection failed
- ⚠️ "Invalid token" - JWT authentication failed

---

## Next Steps

1. ✅ Backend server running on port 5000
2. ✅ MongoDB connected and seeded
3. 📝 Update frontend to use `http://localhost:5000/api` as base URL
4. 📝 Implement user authentication in React
5. 📝 Create case opening animations
6. 📝 Add mini-games endpoints
7. 📝 Implement real-time leaderboard updates

---

## Support

For issues:
1. Check `API_DOCUMENTATION.md` for endpoint details
2. Review error messages in terminal
3. Verify `.env` configuration
4. Ensure MongoDB is running
5. Check network connectivity between frontend and backend

## Resources

- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [JWT Introduction](https://jwt.io/)
- [MongoDB Docs](https://docs.mongodb.com/)
