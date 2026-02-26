# Resume Builder Pro

A full-stack Resume Builder Application built with React, Node.js, Express, and MongoDB.

## Features

- **Authentication**: Secure JWT-based registration and login system.
- **Resume Management**: Create, Read, Update, and Delete your resumes.
- **Analytics Dashboard**: Visualize your resume performance and activity via Recharts.
- **Templates & PDF Export**: Upload custom HTML templates and export your generated resumes directly to PDF using Puppeteer.
- **Activity Tracking**: Comprehensive logging of user activities directly onto the dashboard.
- **Responsive UI/UX**: Built robustly using Ant Design's grid layout with customized styling and glassmorphism.

---

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed:
- Node.js (v16+ recommended)
- MongoDB (running locally on port `27017`, or provide a cloud URI via `.env`)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd resume-builder
   ```

2. Install Backend Dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install Frontend Dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

### Running Locally

You'll need two separate terminal windows/tabs to run both development servers concurrently.

**Terminal 1: Start the Backend Server**
```bash
cd backend
npm start
```
*Note: Make sure your MongoDB service is running locally. The backend server defaults to `http://localhost:5000`.*

**Terminal 2: Start the Frontend React App**
```bash
cd frontend
npm run dev
```
*The React app usually spins up on `http://localhost:5173`. Open this URL in your browser.*

---

## 🔒 Environment Variables

### Backend (`backend/.env`)

Create a `.env` file in the `backend/` directory to override default configurations if required:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/resume-builder
JWT_SECRET=your_super_secret_jwt_signature_key_here
NODE_ENV=development # Set to 'production' for serving frontend through backend
```

---

## 🛠 Deployment Configuration

### Option 1: Full-Stack Monolithic Deployment (Render, Heroku)
The backend is configured to statically serve the built React frontend when `NODE_ENV=production`.

1. In the `frontend` folder, run `npm run build` to generate the `dist` folder.
2. In your hosting platform, point the Root Directory to `backend`.
3. Set the Environment Variables:
   - `NODE_ENV=production`
   - `MONGO_URI=<your-mongodb-atlas-uri>`
   - `JWT_SECRET=<your-jwt-secret>`
4. Build Command: `npm install && cd ../frontend && npm install && npm run build` (depending on platform specific setup)
5. Start Command: `npm start`

### Option 2: Split Deployment
#### Frontend (e.g. Vercel, Netlify)
1. Point your platform to your repository.
2. Set the Root Directory to `frontend`.
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. *Note: Ensure API Base URL is pointed to your deployed production backend instead of localhost via Vite Environment Variables.*

#### Backend (e.g. Render, Railway, Heroku)
1. Point your platform to your repository.
2. Set the Root Directory to `backend`.
3. Build Command: `npm install`
4. Start Command: `npm start`

---

## 📡 API Endpoints

### Auth (`/api/auth`)
- `POST /register`: Register a new user (`name`, `email`, `password`)
- `POST /login`: Authenticate and receive JWT
- `GET /me`: Get current authenticated user details

### Resumes (`/api/entity`)
- `GET /`: Retrieve all resumes for auth user
- `POST /`: Create a new resume (`title`, `description`, `category`, `status`)
- `PUT /:id`: Update a resume
- `DELETE /:id`: Delete a resume

### Analytics & Activity (`/api/analytics` & `/api/activity`)
- `GET /analytics`: Get aggregated pie/bar chart data
- `GET /activity`: Get user activity timeline logs

### Templates & PDF (`/api/templates` & `/api/export`)
- `GET /templates`: Fetch uploaded templates
- `POST /templates/upload`: Upload an HTML template
- `POST /export/pdf/:resumeId`: Generate a PDF using `templateId`

---

## 🤝 Technology Stack

- **Frontend**: React, Vite, Ant Design, Recharts, React Router DOM, Axios
- **Backend**: Node.js, Express.js, Mongoose, JsonWebToken, BcryptJS, Multer, Puppeteer
- **Database**: MongoDB
