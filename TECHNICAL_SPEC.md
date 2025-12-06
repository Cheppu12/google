# Technical Specification: Me-Shopping E-commerce

## 1. Architecture Overview
We follow a **Layered Architecture** (Controller-Service-Model) in a monolithic Node.js application.

### Layers:
1.  **Presentation Layer (Views/Routes)**: Handlebars templates and Express routers.
2.  **Controller Layer**: Handles HTTP requests, validation, and sends responses. Calls Services.
3.  **Service Layer**: Contains business logic (checkout flow, pricing, inventory checks).
4.  **Data Access Layer (Models)**: Mongoose schemas interaction with MongoDB.

### Directory Structure
```
/
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── package.json
├── src/
│   ├── app.js          # Express App configuration
│   ├── server.js       # Entry point
│   ├── config/         # DB, Passport, Cloudinary configs
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Auth, Error, Validation
│   ├── models/         # Mongoose Schemas
│   ├── routes/         # Express Routes
│   ├── services/       # Business Logic
│   ├── utils/          # Helpers (Logger, Constants)
│   └── views/          # Handlebars templates
│       ├── layouts/
│       └── partials/
├── public/             # Static assets (CSS, images, JS)
└── test/               # Tests
```

## 2. Technology Stack
-   **Runtime**: Node.js (v18+)
-   **Framework**: Express.js
-   **Database**: MongoDB (via Mongoose)
-   **Templating**: Handlebars (hbs)
-   **Styling**: Vanilla CSS (matching `WebDesigne.html`)
-   **Authentication**: Passport.js (Local + Google)
-   **Session**: express-session + connect-mongo
-   **Payment**: Stripe
-   **Email**: Nodemailer
-   **Containerization**: Docker

## 3. Key Design Decisions
-   **State Management**: Session-based auth for simplicity and security (HttpOnly cookies).
-   **Error Handling**: Centralized error handling middleware.
-   **Validation**: Input validation at the controller level using Joi (or Zod).
-   **Security**: Helmet for headers, bcrypt for passwords, rate-limiting for auth routes.
```
