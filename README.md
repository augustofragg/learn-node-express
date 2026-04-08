# 📘 ExpressJS + TypeScript Learning Repository

This repository is dedicated to studying and practicing the **Express.js** framework using **TypeScript**, focusing on building a structured, type-safe backend application.

It covers core backend concepts such as routing, middleware architecture, centralized error handling, static file serving, and file system operations.

## 🚀 Objectives

* Build backend applications using **Express + TypeScript**
* Apply **type safety** across the entire request/response lifecycle
* Understand Express internals without heavy abstractions
* Follow clean architecture and code organization principles
* Prepare a solid foundation for scalable backend systems

## 📂 Covered Topics

### 📌 Routing

* Typed route parameters (`req.params`)
* Typed query strings (`req.query`)
* Request body validation and typing (`req.body`)
* RESTful design patterns

### ⚙️ Middleware

* Custom middleware with TypeScript typing
* Request/response lifecycle
* Middleware composition
* Global vs route-level middleware

### ❌ Error Handling

* Centralized error handler
* Custom error classes (e.g., `AppError`)
* Async error handling
* Strongly typed error responses

### 🗂️ Static Files

* Serving static assets with Express
* HTML5 / CSS3 integration
* Public directory structure

### 📁 File System (FS Module)

* File reading and writing
* Directory manipulation
* Simple persistence strategies without a database

## 🛠️ Technologies Used

* Node.js
* Express.js
* TypeScript
* HTML5 / CSS3
* Node.js native modules (`fs`, `path`)

## 📦 Project Structure (Example)

```
├── src/
│   ├── routes/
│   ├── middlewares/
│   ├── controllers/
│   ├── services/
│   ├── types/
│   ├── utils/
│   └── server.ts
├── public/
│   ├── css/
│   ├── images/
│   └── index.html
├── tsconfig.json
├── package.json
└── README.md
```

## ▶️ How to Run

```bash
# Install dependencies
npm install

# Run in development mode (ts-node / tsx / nodemon)
npm run dev

# Build project
npm run build

# Run production build
npm start
```

Server runs at:

```
http://localhost:3000
```

## 🧠 TypeScript Highlights

* Strong typing for `Request`, `Response`, and `NextFunction`
* Custom interfaces for request bodies and params
* Centralized type definitions (`/types`)
* Safer error handling with custom classes
* Improved developer experience with autocomplete and static analysis

## 📚 Learning Approach

This project intentionally avoids full-stack frameworks (like NestJS) to focus on understanding:

* How Express works under the hood
* How middleware pipelines are executed
* How to design a backend structure from scratch using TypeScript

## 📌 Notes

This repository is part of my backend engineering learning journey and will evolve as I explore more advanced concepts and best practices.

## 👨‍💻 Author

Developed by **Augusto Fragg**