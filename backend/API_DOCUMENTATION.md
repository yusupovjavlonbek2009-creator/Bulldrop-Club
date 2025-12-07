# Bulldrop Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_token_here>
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

Request Body:
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "confirmPassword": "string"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "username": "string",
    "email": "string",
    "bitcoinBalance": 0.5
  }
}
```

---

### 2. Login User
**POST** `/auth/login`

Request Body:
```json
{
  "email": "string",
  "password": "string"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "username": "string",
    "email": "string",
    "bitcoinBalance": 0.5,
    "totalEarnings": 0,
    "rank": 0
  }
}
```

---

### 3. Get User Profile
**GET** `/auth/profile` (Protected)

Response (200):
```json
{
  "_id": "user_id",
  "username": "string",
  "email": "string",
  "bitcoinBalance": 0.5,
  "totalEarnings": 0,
  "rank": 0,
  "avatar": "url",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

---

### 4. Deposit Bitcoin
**POST** `/auth/deposit` (Protected)

Request Body:
```json
{
  "amount": 1.5
}
```

Response (200):
```json
{
  "message": "Deposit successful",
  "bitcoinBalance": 2.0
}
```

---

### 5. Withdraw Bitcoin
**POST** `/auth/withdraw` (Protected)

Request Body:
```json
{
  "amount": 0.5
}
```

Response (200):
```json
{
  "message": "Withdrawal successful",
  "bitcoinBalance": 1.5
}
```

---

## Cases Endpoints

### 1. Get All Cases
**GET** `/cases`

Response (200):
```json
[
  {
    "_id": "case_id",
    "name": "Samurai Spirit",
    "emoji": "🗻",
    "category": "Samurai",
    "price": 19,
    "rarity": "common",
    "items": [
      {
        "name": "Katana Blade",
        "rarity": "legendary",
        "probability": 0.05,
        "value": 450
      }
    ],
    "description": "string",
    "createdAt": "timestamp"
  }
]
```

---

### 2. Get Cases by Category
**GET** `/cases/category/:category`

Categories: `Samurai`, `Free Keys`, `Cinema Legends`, `Kings of the Road`, `Anime`, `Treasures`

Response (200): Array of cases in the specified category

---

### 3. Get Single Case
**GET** `/cases/:id`

Response (200): Single case object

---

### 4. Create Case (Admin)
**POST** `/cases` (Protected)

Request Body:
```json
{
  "name": "string",
  "emoji": "string",
  "category": "string",
  "price": 50,
  "rarity": "rare",
  "items": [
    {
      "name": "string",
      "rarity": "string",
      "probability": 0.3,
      "value": 100
    }
  ],
  "description": "string"
}
```

---

## Openings Endpoints

### 1. Open a Case
**POST** `/openings/open` (Protected)

Request Body:
```json
{
  "caseId": "case_id"
}
```

Response (200):
```json
{
  "message": "Case opened successfully",
  "itemWon": {
    "name": "item_name",
    "rarity": "legendary",
    "value": 450
  },
  "profit": 400,
  "newBalance": 1.5,
  "totalEarnings": 5.2
}
```

---

### 2. Get Opening History
**GET** `/openings/history` (Protected)

Response (200):
```json
[
  {
    "_id": "opening_id",
    "userId": "user_id",
    "caseId": {
      "_id": "case_id",
      "name": "Samurai Spirit",
      "price": 19
    },
    "itemWon": {
      "name": "Katana Blade",
      "rarity": "legendary",
      "value": 450
    },
    "costPerOpen": 19,
    "profit": 431,
    "status": "opened",
    "openedAt": "timestamp"
  }
]
```

---

### 3. Get Leaderboard
**GET** `/openings/leaderboard`

Response (200):
```json
[
  {
    "rank": 1,
    "_id": "user_id",
    "username": "CryptoKing",
    "totalEarnings": 12.456,
    "bitcoinBalance": 5.234,
    "avatar": "url"
  }
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid request parameters"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided" or "Invalid token"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Setup Instructions

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bulldrop
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

3. Seed database (optional):
```bash
node seed.js
```

4. Start server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

---

## Testing with cURL

### Register:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@bulldrop.club",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@bulldrop.club",
    "password": "password123"
  }'
```

### Get All Cases:
```bash
curl http://localhost:5000/api/cases
```

### Open Case (with token):
```bash
curl -X POST http://localhost:5000/api/openings/open \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "caseId": "case_id_here"
  }'
```
