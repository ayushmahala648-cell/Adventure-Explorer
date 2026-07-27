# 🌍 Adventure Explorer

A simple REST API built using **Node.js' native HTTP module** along with a frontend built using **HTML, CSS, and JavaScript**.

The application allows users to explore adventure destinations around the world by filtering them based on **continent** and **country**.

This application has been made as a part of scrimba couse to understand about building simple REST-API .

---

## 🚀 Features

- 🌎 Browse adventure destinations
- 🔍 Filter by continent
- 🗺️ Filter by country
- 📦 REST API built without Express.js
- 📄 JSON responses
- 🎨 Simple frontend interface

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- JavaScript (Vanilla JS)

### Backend
- Node.js
- Native HTTP Module (`http`)

---

## 📁 Project Structure

```
Adventure-Explorer/
│
├── backend/
│   ├── data/
│   ├── database/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/adventure-explorer.git
```

Move into the project folder

```bash
cd adventure-explorer
```

Move into the backend

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Start the server

```bash
npm start
```

The server will start on

```
http://localhost:8000
```

Now open the `frontend/index.html` file in your browser.

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/adventures` | Returns all adventure places |
| GET | `/api/adventures?continent=Asia` | Filter by continent |
| GET | `/api/adventures?country=India` | Filter by country |
| GET | `/api/adventures?continent=Asia&country=India` | Filter by both |

> Replace the endpoint names if your API uses different routes.

---

## 💡 What I Learned

This project helped me understand:

- Creating an HTTP server using Node.js
- REST API fundamentals
- Routing without Express.js
- Handling query parameters
- Sending JSON responses
- Organizing backend code into modules
- Frontend-backend communication using Fetch API

---


## 🔮 Future Improvements

- Add more adventure destinations
- Add search functionality
- Connect to a database (MongoDB)
- Build the frontend using React
- Deploy the application online

---

## 👨‍💻 Author

**Ayush Mahala**

If you found this project helpful, feel free to ⭐ the repository.