# Routes, Utils, Views & 404 — Express.js Practice Project

A Node.js and Express.js learning project that organises a small web app into separate **routes**, **utils** and **views** folders, with a custom **404 page** for unknown URLs.

## 🛠️ Tech Stack

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- **Runtime:** Node.js
- **Framework:** Express.js 5
- **Dev tool:** nodemon (listed in dependencies)

## 📁 Project Structure

```
Routes-Utils-views-404/
├── routes/       # Route modules (home and contact routers)
├── utils/        # Shared helper utilities (e.g. path helper)
├── views/        # HTML views served by the routes, including the 404 page
├── app.js        # Express app setup: middleware, routers and 404 handler
├── server.js     # Server entry point (npm start)
└── package.json  # Dependencies and scripts
```

## ✨ What It Demonstrates

- Splitting an Express app into modular route files (`homeRouter`, `contactRouter`)
- Serving static HTML views from a dedicated `views/` folder
- A shared `utils/` helper for resolving file paths
- URL-encoded form body parsing with Express middleware
- A catch-all handler that returns a custom 404 page with the correct status code

## 🚀 Run Locally

```bash
git clone https://github.com/Shakti-kumar9/Routes-Utils-views-404.git
cd Routes-Utils-views-404
npm install
npm start
```

`npm start` runs `node server.js`. Then open the local address printed in your terminal in the browser; visiting an unknown path shows the custom 404 page.

## 👤 Author

**Shakti Kumar Singh** — Full Stack Web Developer from Faridabad, India

- Portfolio: [shaktikumarsingh.in](https://shaktikumarsingh.in/)
- GitHub: [@Shakti-kumar9](https://github.com/Shakti-kumar9)
