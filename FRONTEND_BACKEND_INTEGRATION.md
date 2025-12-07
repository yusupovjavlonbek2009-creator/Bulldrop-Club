# Frontend-Backend Integration Guide

This guide shows how to connect your Bulldrop React frontend to the new Node.js backend.

## Setup

### 1. Start Both Servers

**Terminal 1 - Backend (port 5000):**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend (port 5173/5174):**
```bash
npm run dev
```

Both should now be running and communicating.

---

## Create API Client

Create `src/utils/api.js` in your frontend project:

```javascript
// src/utils/api.js

const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API calls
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

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API Error');
  }

  return response.json();
};

// AUTHENTICATION ENDPOINTS
export const auth = {
  register: (data) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  login: (email, password) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),

  getProfile: () => apiCall('/auth/profile'),

  deposit: (amount) => apiCall('/auth/deposit', {
    method: 'POST',
    body: JSON.stringify({ amount }),
  }),

  withdraw: (amount) => apiCall('/auth/withdraw', {
    method: 'POST',
    body: JSON.stringify({ amount }),
  }),
};

// CASES ENDPOINTS
export const cases = {
  getAll: () => apiCall('/cases'),

  getByCategory: (category) => apiCall(`/cases/category/${category}`),

  getById: (id) => apiCall(`/cases/${id}`),

  create: (data) => apiCall('/cases', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// OPENINGS ENDPOINTS
export const openings = {
  open: (caseId) => apiCall('/openings/open', {
    method: 'POST',
    body: JSON.stringify({ caseId }),
  }),

  getHistory: () => apiCall('/openings/history'),

  getLeaderboard: () => apiCall('/openings/leaderboard'),
};
```

---

## Create Auth Context

Create `src/context/AuthContext.jsx` for managing user authentication:

```javascript
// src/context/AuthContext.jsx

import React, { createContext, useState, useEffect } from 'react';
import * as api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load user profile on mount if token exists
  useEffect(() => {
    if (token) {
      loadProfile();
    }
  }, [token]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const profile = await api.auth.getProfile();
      setUser(profile);
    } catch (err) {
      setError(err.message);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const register = async (username, email, password, confirmPassword) => {
    try {
      setLoading(true);
      const response = await api.auth.register({
        username,
        email,
        password,
        confirmPassword,
      });
      setToken(response.token);
      localStorage.setItem('token', response.token);
      setUser(response.user);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await api.auth.login(email, password);
      setToken(response.token);
      localStorage.setItem('token', response.token);
      setUser(response.user);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  const deposit = async (amount) => {
    try {
      const response = await api.auth.deposit(amount);
      setUser({ ...user, bitcoinBalance: response.bitcoinBalance });
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const withdraw = async (amount) => {
    try {
      const response = await api.auth.withdraw(amount);
      setUser({ ...user, bitcoinBalance: response.bitcoinBalance });
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        register,
        login,
        logout,
        deposit,
        withdraw,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
```

---

## Update App.jsx

Wrap your app with AuthProvider:

```javascript
// src/App.jsx

import React from 'react';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CaseShowcase from './components/CaseShowcase';
import PromoSection from './components/PromoSection';
import MiniGames from './components/MiniGames';
import Leaderboard from './components/Leaderboard';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Header />
        <Hero />
        <CaseShowcase />
        <PromoSection />
        <MiniGames />
        <Leaderboard />
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
```

---

## Update Components

### Example: Header Component with Auth

```javascript
// src/components/Header.jsx

import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Header.css';

const Header = () => {
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-text">⚡ BULLDROP</span>
        </div>
        
        <nav className="nav">
          {isAuthenticated ? (
            <>
              <span className="bitcoin-balance">
                ฿ {user?.bitcoinBalance?.toFixed(3) || '0.000'}
              </span>
              <button className="btn-deposit">Deposit</button>
              <button onClick={logout} className="btn-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="btn-login">Login</button>
              <button className="btn-register">Register</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
```

### Example: CaseShowcase with Real Data

```javascript
// src/components/CaseShowcase.jsx

import React, { useEffect, useState } from 'react';
import * as api from '../utils/api';
import './CaseShowcase.css';

const CaseShowcase = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      setLoading(true);
      const allCases = await api.cases.getAll();
      setCases(allCases);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading cases...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <section className="case-showcase">
      <h2>Available Cases</h2>
      <div className="cases-grid">
        {cases.map((caseItem) => (
          <div key={caseItem._id} className="case-card">
            <div className="case-emoji">{caseItem.emoji}</div>
            <h3>{caseItem.name}</h3>
            <p className="case-price">฿ {caseItem.price}</p>
            <p className="case-category">{caseItem.category}</p>
            <button className="btn-open-case">Open Case</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseShowcase;
```

### Example: Leaderboard with Real Data

```javascript
// src/components/Leaderboard.jsx

import React, { useEffect, useState } from 'react';
import * as api from '../utils/api';
import './Leaderboard.css';

const Leaderboard = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const leaderboard = await api.openings.getLeaderboard();
      setPlayers(leaderboard);
    } catch (err) {
      console.error('Failed to fetch leaderboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading leaderboard...</div>;

  return (
    <section className="leaderboard">
      <h2>🏆 Leaderboard</h2>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player</th>
            <th>Total Earnings</th>
            <th>Balance</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player) => (
            <tr key={player._id}>
              <td>#{player.rank}</td>
              <td>{player.username}</td>
              <td>฿ {player.totalEarnings.toFixed(3)}</td>
              <td>฿ {player.bitcoinBalance.toFixed(3)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default Leaderboard;
```

---

## Running the Integrated App

1. **Terminal 1 - MongoDB:**
   ```bash
   mongod
   ```

2. **Terminal 2 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

3. **Terminal 3 - Frontend:**
   ```bash
   npm run dev
   ```

4. **Open Browser:**
   Navigate to `http://localhost:5173`

---

## Environment Variables

Create `.env` in frontend root (optional):
```
VITE_API_URL=http://localhost:5000/api
```

Update `src/utils/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

---

## Testing Endpoints

### Using cURL:

**Register:**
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

**Get Cases:**
```bash
curl http://localhost:5000/api/cases
```

**Get Leaderboard:**
```bash
curl http://localhost:5000/api/openings/leaderboard
```

---

## Troubleshooting

### CORS Error
If you see: `Access to XMLHttpRequest blocked by CORS policy`
- Ensure backend is running on port 5000
- Backend already has CORS enabled in `server.js`
- Check API_BASE_URL is correct

### Token Not Working
- Verify token is being saved to localStorage
- Check Authorization header format: `Bearer <token>`
- Tokens expire after 7 days (modify in `routes/auth.js` if needed)

### Database Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in `.env`
- Verify database name matches in both places

### 404 Errors
- Confirm backend server is running
- Check endpoint paths match API documentation
- Verify token is included for protected routes

---

## Next Steps

1. ✅ Create login/register pages
2. ✅ Implement case opening animation
3. ✅ Create user dashboard
4. ✅ Add mini-games functionality
5. ✅ Implement real-time WebSocket updates
6. ✅ Create admin panel
7. ✅ Deploy to production

---

For more details:
- Backend: See `backend/API_DOCUMENTATION.md`
- Setup: See `backend/SETUP_GUIDE.md`
- Summary: See `backend/BACKEND_SUMMARY.md`
