# Deployment Guide

This guide describes how to deploy the **Me-Shopping** e-commerce application.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Database (Atlas or Self-hosted)
- Cloudinary Account (for image hosting)
- Stripe Account (for payments)

## Environment Variables

Ensure the following environment variables are set in your production environment (or `.env` file):

```bash
PORT=3000
NODE_ENV=production
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>
SESSION_SECRET=your_complex_session_secret
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
CALLBACK_URL=https://your-domain.com/auth/google/callback
```

---

## Option 1: Docker (Recommended)

This project includes a `Dockerfile` and `docker-compose.yml` for easy containerization.

### 1. Build and Run with Docker Compose

If you have a local MongoDB instance or want to spin one up with the app:

```bash
docker-compose up --build -d
```

This will start the application on port `3000` and a MongoDB instance on port `27017`.

### 2. Building a Production Image

To build a standalone image for registries like Docker Hub or AWS ECR:

```bash
docker build -t me-shopping-app .
```

To run the container:

```bash
docker run -p 3000:3000 --env-file .env me-shopping-app
```

---

## Option 2: Manual Node.js Deployment

### 1. Install Dependencies

```bash
npm install --production
```

### 2. Build (if applicable)

*Note: This is an Express/Handlebars app, so no build step is strictly required unless you add frontend compilation.*

### 3. Start the Server

```bash
npm start
```

Or using Process Manager (PM2):

```bash
npm install -g pm2
pm2 start src/server.js --name "me-shopping"
```

---

## Deployment Platforms

### Vercel
1. Create a `vercel.json` configuration if needed (mostly for serverless adaptation).
2. Since this is a specialized Express app with persistent sessions and database connections, a standard container deployment (like Railway, Render, or Heroku) is often more suitable than Vercel Serverless Functions.

### Render / Railway / Heroku
1. Connect your GitHub repository.
2. Set the `Build Command` to `npm install`.
3. Set the `Start Command` to `npm start`.
4. add all Environment Variables in the platform dashboard.
