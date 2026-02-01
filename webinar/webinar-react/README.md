# Times Tech Learning Platform - Webinar Registration

A production-ready **Webinar Registration Platform** built with **React 18 (Vite)**, **MongoDB Atlas**, and **Vercel Serverless Functions**.

## 🎯 Project Overview

**Platform Name:** Times Tech Learning Platform  
**Webinar Title:** React Mastery Webinar – Build 20+ Real World Applications  
**Mentor:** Mani (Self-taught React Developer, Student)  
**Date:** February 8, 2026  
**Time:** 7:00 PM - 8:00 PM IST  
**Language:** Tamil  
**Certification:** E-Certificate Provided

## 🚀 Tech Stack

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Framer Motion** for animations
- **Tailwind CSS** for styling

### Backend
- **Vercel Serverless Functions** (API routes)
- **MongoDB Atlas** for database

### Features
- ✅ Dark/Light theme toggle
- ✅ Responsive design (Mobile + Desktop)
- ✅ Real-time form validation
- ✅ Duplicate email prevention
- ✅ Seat availability tracking (100 seats limit)
- ✅ Gmail-only registration
- ✅ WhatsApp number validation (Indian format)
- ✅ Conditional form fields (Student/Professional)
- ✅ Animated UI with Framer Motion
- ✅ SEO optimized

## 📁 Project Structure

```
webinar-react/
├── api/                          # Vercel Serverless Functions
│   ├── lib/
│   │   └── mongodb.js           # MongoDB connection utility
│   ├── register.js              # Registration API endpoint
│   └── seats.js                 # Seat availability API
├── src/
│   ├── components/
│   │   ├── CountdownTimer.jsx   # Countdown timer component
│   │   └── Navbar.jsx           # Navigation with theme toggle
│   ├── pages/
│   │   ├── LandingPage.jsx      # Home page
│   │   ├── AboutPage.jsx        # About webinar page
│   │   ├── RegistrationPage.jsx # Registration form
│   │   └── ConfirmationPage.jsx # Success confirmation
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template with SEO
├── tailwind.config.js           # Tailwind configuration
├── vercel.json                  # Vercel deployment config
└── package.json                 # Dependencies
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account
- Vercel account (for deployment)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd webinar-react
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/webinar_platform?retryWrites=true&w=majority
NODE_ENV=development
```

Replace with your MongoDB Atlas connection string.

### 4. MongoDB Setup

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database named `webinar_platform`
4. Create a collection named `registrations`
5. Create a unique index on the `email` field:

```javascript
db.registrations.createIndex({ email: 1 }, { unique: true })
```

### 5. Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📊 Database Schema

**Collection:** `registrations`

```javascript
{
  name: String,          // Full name
  dob: Date,            // Date of birth
  email: String,        // Gmail address (unique)
  whatsapp: String,     // 10-digit Indian mobile number
  status: String,       // "Student" or "Working Professional"
  college: String,      // College name (if Student)
  year: String,         // Current year (if Student)
  createdAt: Date       // Registration timestamp
}
```

## 🌐 API Endpoints

### POST `/api/register`
Register a new user for the webinar.

**Request Body:**
```json
{
  "name": "John Doe",
  "dob": "2000-01-01",
  "email": "john@gmail.com",
  "whatsapp": "9876543210",
  "status": "Student",
  "college": "ABC College",
  "year": "3rd Year"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful!",
  "data": {
    "name": "John Doe",
    "email": "john@gmail.com"
  }
}
```

### GET `/api/seats`
Get current seat availability.

**Response:**
```json
{
  "totalSeats": 100,
  "registeredSeats": 45,
  "availableSeats": 55,
  "isFull": false
}
```

## 🎨 Features & Validation

### Registration Form Validation
- **Name:** Minimum 3 characters
- **Email:** Gmail addresses only (`@gmail.com`)
- **WhatsApp:** 10-digit Indian mobile number (starts with 6-9)
- **Date of Birth:** Valid age range (10-100 years)
- **Status:** Required selection
- **College & Year:** Required only for Students

### Duplicate Prevention
- One email = One registration
- Unique email constraint in MongoDB
- Real-time duplicate checking

### Seat Management
- Total seats: 100
- Real-time availability display
- Registration disabled when full

## 🚀 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

4. Add Environment Variables in Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add `MONGODB_URI` with your MongoDB connection string

### Environment Variables on Vercel
```
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=production
```

## 🎯 Pages

1. **Landing Page** (`/`)
   - Hero section with webinar details
   - Countdown timer
   - Seat availability
   - Key highlights
   - Coming soon banner

2. **About Page** (`/about`)
   - What you'll learn
   - 20+ project list
   - Who should attend
   - Mentor information

3. **Registration Page** (`/register`)
   - Comprehensive registration form
   - Real-time validation
   - Seat availability check
   - Error handling

4. **Confirmation Page** (`/confirmation`)
   - Success message
   - Webinar details
   - Next steps
   - WhatsApp group link

## 🎨 Design Features

- **Purple-based Professional Theme**
- **Dark Mode by Default** with Light Mode toggle
- **Glassmorphism UI** elements
- **Smooth Framer Motion Animations**
- **Responsive Design** (Mobile-first)
- **Premium Typography** (Inter font)
- **Gradient Accents**
- **Hover Effects & Micro-interactions**

## 📱 WhatsApp Integration

After successful registration, users are directed to join the WhatsApp group:
```
https://chat.whatsapp.com/F0DRqAYW7mR5mZIAID3FeK?mode=gi_c
```

## 🔒 Security Features

- Email uniqueness validation
- Input sanitization
- CORS enabled for API routes
- Environment variables for sensitive data
- MongoDB connection pooling

## 📈 Performance Optimizations

- Vite for fast builds
- Code splitting with React Router
- Lazy loading where applicable
- Optimized images
- Minimal bundle size

## 🧪 Testing Locally

1. Start the development server:
```bash
npm run dev
```

2. Test API endpoints:
   - Registration: POST to `/api/register`
   - Seats: GET from `/api/seats`

3. Test form validation:
   - Try invalid emails
   - Try duplicate registrations
   - Test conditional fields

## 📝 License

This project is built for Times Tech Learning Platform.

## 👨‍💻 Developer

Built by a Senior MNC-level Frontend Architect following industry best practices.

---

**Ready to deploy?** Follow the deployment steps above and launch your webinar platform! 🚀
