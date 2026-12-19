
# SHRINKR 🔗

### Shorten Links. Expand Possibilities.

SHRINKR is a full-stack URL shortener application that converts long URLs into short, shareable links. It also allows users to create custom short codes and track link clicks through a dynamic dashboard.

## ✨ Features

- Shorten long URLs instantly.
- Generate unique short codes automatically.
- Create custom short codes.
- Redirect short URLs to their original destinations.
- Track the number of clicks on each link.
- View all created links in a dynamic dashboard.
- Copy shortened URLs easily.
- Validate URLs and prevent duplicate custom codes.
- Responsive user interface.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Tools**
- VS Code
- Git & GitHub
- Hoppscotch

## 📁 Project Structure

```text
SHRINKR/
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SHRINKR
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in your terminal.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/urls | Create a short URL |
| GET | /api/urls | Fetch all URLs |
| GET | /:shortCode | Redirect to original URL |

## 🧪 Testing

API endpoints were tested using Hoppscotch.

Validation includes:
- Empty URL validation
- Invalid URL validation
- Custom short code creation
- Invalid custom code validation
- Duplicate custom code prevention

## 📸 Screenshots

Screenshots of the application will be added here.

## 👨‍💻 Author

**Omkar Tiwari**

GitHub: [OmkarTiwari05](https://github.com/OmkarTiwari05)

---

Made with ❤️ using React, Node.js and MongoDB.
