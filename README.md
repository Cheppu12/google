# Me-Shopping E-commerce Platform

A production-ready, full-stack e-commerce application built with Node.js, Express, MongoDB, and Stripe.

## Features

-   **User Authentication**: Local email/password and Google OAuth login.
-   **Product Management**: Admin dashboard to Create, Read, Update, and Delete products with image uploads (Cloudinary).
-   **Shopping Experience**:
    -   Responsive Home and Shop pages.
    -   Product filtering and pagination.
    -   Shopping Cart (Session-based).
-   **Checkout & Payments**: Integrated Stripe Payments (Credit Cards).
-   **Order Management**:
    -   Customer Order History.
    -   Admin Order Status Management.
    -   Email Notifications (Nodemailer).
-   **Security**:
    -   Rate Limiting.
    -   Input Validation (Joi).
    -   XSS & NoSQL Injection Protection.
    -   Secure Helmet Headers (CSP).

## Tech Stack

-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB (Mongoose)
-   **Frontend**: Handlebars (HBS), Tailwind CSS
-   **Payment**: Stripe API
-   **Auth**: Passport.js
-   **Testing**: Jest, Supertest

## Getting Started

### Prerequisites

-   Node.js v14+
-   MongoDB installed locally or an Atlas URI

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/me-shopping.git
    cd me-shopping
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up Environment Variables:
    Copy `.env.example` to `.env` and fill in your credentials.
    ```bash
    cp .env.example .env
    ```

### Running the App

**Development Mode** (with nodemon):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

## Running Tests

Run the full test suite (Smoke, Integration, Unit):
```bash
npm test
```

## License

ISC
