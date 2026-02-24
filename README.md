# URL Shortener with Authentication

A simple URL Shortener application built using Node.js, Express, MongoDB, and EJS.  
This project was created in November 2025 while learning backend development concepts and understanding how routing, authentication, and database integration work together.  
The project was built by following a tutorial and modifying it for learning and practice purposes.

---

## Features

- User Signup & Login
- Password hashing using bcrypt
- JWT-based authentication (stored in cookies)
- Create short URLs
- Redirect short URLs to original links
- Track total clicks and visit timestamps
- Server-side rendering using EJS

---

## Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- EJS
- JWT (jsonwebtoken)
- bcrypt
- nanoid
- cookie-parser
- dotenv

---

## Project Structure

src/
│
├── models/
│ ├── url.js
│ └── user.js
│
├── controllers/
│ ├── url.js
│ └── user.js
│
├── routes/
│ ├── staticRouter.js
│ ├── url.js
│ └── user.js
│
├── service/
│ └── auth.js
│
├── middleware/
│ └── auth.js
│
├── views/
│ ├── home.ejs
│ ├── signup.ejs
│ └── login.ejs
│
├── connect.js
└── index.js

---

## Installation & Setup

### Clone the repository
```bash
git clone https://github.com/Mohammed-ameen-co/UrlShortner.git
cd UrlShortner
```

### Install dependencies
```bash
npm install
```

### Create a .env file
```env
PORT=4000
JWT_SECRET=your_secret_key
```

### Start MongoDB locally

Make sure MongoDB is running:

mongodb://localhost:27017/url-shortener

### Run the server
```bash
npm start

Server will run on:

http://localhost:4000
```

---

## Authentication Flow

- User signs up
- Password is hashed using bcrypt
- On login, JWT token is generated
- Token is stored in cookies
- Protected routes require login
- Middleware checks token validity

---

## URL Analytics

Endpoint:

GET /url/analytics/:shortId

Response contains:

- totalClicks
- visit timestamps

---

## Learning Purpose

This project was built for practice and learning backend fundamentals including:

- Express routing
- MVC structure
- MongoDB integration
- JWT authentication
- Middleware usage
- Server-side rendering

---

## Future Improvements

- Better error handling
- Token expiry
- Rate limiting
- Production deployment

---

## Author

Aameen Rangrej  
Backend Developer (Learning Phase)