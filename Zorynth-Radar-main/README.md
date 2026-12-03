# 🌦️ WeatherScope - Zorynth Radar

**Meteorological Insights & Weather Operations Console**

A comprehensive, feature-rich weather application that provides real-time meteorological data, personalized alerts, and advanced weather intelligence for users worldwide. Built with a modern tech stack combining Express.js backend with an interactive frontend interface.

[![GitHub License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)](https://nodejs.org/)
[![Express Version](https://img.shields.io/badge/express-%5E4.19.2-blue)](https://expressjs.com/)

---

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Database Models](#database-models)
- [Usage](#usage)
- [Key Features](#key-features)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## ✨ Features

### Core Weather Functionality
- **Real-time Weather Data**: Access current weather conditions, temperature, humidity, wind speed, and more
- **5-Day Forecast**: Detailed 5-day weather forecasts for any location
- **Air Quality Index (AQI)**: Monitor air pollution levels and environmental quality
- **Meteorological Precision**: Advanced atmospheric analysis and weather intelligence
- **UV Index Monitoring**: Track UV radiation levels for health and safety

### User Features
- **User Authentication**: Secure login and signup with bcryptjs password hashing
- **Saved Locations**: Bookmark and manage multiple weather locations
- **Smart Alerts**: Configure custom weather alerts based on:
  - Temperature thresholds
  - Humidity levels
  - Wind speed conditions
  - Air Quality Index (AQI)
- **Data Export**: Export weather data and reports in PDF format

### Advanced Intelligence
- **Weather Intelligence Dashboard**: Atmospheric intelligence analysis
- **Meteorological Precision Insights**: Deep weather pattern analysis
- **Cyclone/Storm Tracking**: Monitor severe weather events
- **Precipitation Analytics**: Detailed rainfall and precipitation forecasts

### UI/UX
- **Responsive Design**: Mobile-first design for all device sizes
- **Dark/Light Mode**: Seamless theme switching
- **Intuitive Dashboard**: Centralized weather operations console
- **Immersive Landing Page**: WebGL 3D visualization with Three.js
- **Material Design Symbols**: Modern icon system with Google Material Symbols

---

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js 4.19.2
- **Database**: MongoDB with Mongoose 8.3.1
- **Authentication**: JWT (jsonwebtoken) + bcryptjs
- **PDF Generation**: PDFKit
- **Environment**: dotenv for configuration

### Frontend
- **HTML5** with semantic markup
- **CSS Framework**: Tailwind CSS with plugins (forms, container queries)
- **JavaScript**: Vanilla ES6+ with modular components
- **UI Components**: Custom layouts and reusable components
- **3D Graphics**: Three.js for immersive visualizations
- **PDF Rendering**: jsPDF library (local to prevent tracking prevention issues)
- **Fonts**: Plus Jakarta Sans, Inter, Sora, Geist
- **Icons**: Google Material Symbols

### Utilities
- **Logging**: Custom logger middleware for request tracking
- **Cookie Management**: cookie-parser for session handling
- **Development**: Nodemon for hot reloading

### External APIs
- **Weather Data**: Third-party Weather API (configured via environment variables)
- **Air Quality**: AQI data integration

---

## 📦 Prerequisites

Before installation, ensure you have:

- **Node.js** v14.0.0 or higher
- **npm** or **yarn** package manager
- **MongoDB** instance (local or cloud-based like MongoDB Atlas)
- **Weather API Key** (from your chosen weather service provider)
- **Git** for version control

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/TheOrionGD/Zorynth-Radar.git
cd Zorynth-Radar
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Express and middleware
- Mongoose for database operations
- Authentication libraries
- Development tools (nodemon)

### 3. Create Environment File

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

---

## ⚙️ Configuration

### Environment Variables

Set up your `.env` file with the following variables:

```env
# Server Configuration
PORT=3000
VITE_PORT=3000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/weatherscope
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/weatherscope

# Weather API
WEATHER_API_KEY=your_weather_api_key_here
VITE_WEATHER_API_KEY=your_weather_api_key_here

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Node Environment
NODE_ENV=development
```

### Database Setup

1. **Local MongoDB**: Ensure MongoDB is running locally
2. **MongoDB Atlas**: Use your connection string from Atlas dashboard
3. **Database Seeding**: Run `dump-db.js` to seed initial data (if available)

```bash
node dump-db.js
```

---

## 📁 Project Structure

```
WeatherScope-Web/
├── public/                          # Static frontend files
│   ├── index.html                   # Main HTML entry point
│   ├── LOGO.png                     # Application favicon
│   └── js/
│       ├── api.js                   # API client utilities
│       ├── app.js                   # Main application logic
│       ├── router.js                # Frontend routing
│       ├── jspdf.umd.min.js         # PDF generation
│       ├── components/
│       │   └── layouts.js           # Reusable layout components
│       └── views/                   # Page components
│           ├── dashboard.js         # Main dashboard
│           ├── city.js              # City detail view
│           ├── forecast.js          # Forecast view
│           ├── alerts.js            # Alerts management
│           ├── locations.js         # Saved locations
│           ├── search.js            # Location search
│           ├── export.js            # Data export interface
│           ├── intelligence.js      # Weather intelligence
│           ├── cyclone.js           # Storm tracking
│           ├── wind.js              # Wind analysis
│           ├── precipitation.js     # Rainfall data
│           ├── uv.js                # UV index
│           ├── vault.js             # Data vault
│           ├── settings.js          # User settings
│           ├── login.js             # Authentication
│           ├── signup.js            # User registration
│           ├── landing.js           # Landing page
│           ├── splash.js            # Splash screen
│           └── support.js           # Help & support
│
├── src/                             # Backend source code
│   ├── middleware/
│   │   └── auth.js                  # JWT authentication middleware
│   ├── models/                      # Mongoose schemas
│   │   ├── User.js                  # User model
│   │   ├── Alert.js                 # Weather alerts model
│   │   ├── SavedLocation.js         # Bookmarked locations
│   │   └── WeatherSnapshot.js       # Historical weather data
│   ├── routes/                      # API endpoints
│   │   ├── auth.js                  # Authentication routes
│   │   ├── user.js                  # User profile routes
│   │   ├── weather.js               # Weather data routes
│   │   ├── locations.js             # Location management routes
│   │   ├── alerts.js                # Alert configuration routes
│   │   └── export.js                # Data export routes
│   └── utils/
│       └── logger.js                # Logging utility
│
├── system ui and code/              # UI designs and prototypes
│   ├── LANDING/                     # Landing page designs
│   ├── dashboard_desktop/           # Desktop dashboard UI
│   ├── account_settings/            # Settings UI designs
│   ├── alerts_desktop/              # Alerts UI
│   ├── forecast_enhanced/           # Enhanced forecast designs
│   └── [other UI components]        # Various UI mockups
│
├── server.js                        # Express server entry point
├── dump-db.js                       # Database seeding script
├── package.json                     # Project dependencies
├── package-lock.json                # Locked dependency versions
├── netlify.toml                     # Netlify deployment config
├── .env                             # Environment variables
├── .gitignore                       # Git ignore rules
└── README.md                        # This file
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### POST `/auth/signup`
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "_id": "userId",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### POST `/auth/login`
Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

#### POST `/auth/logout`
Logout user and invalidate session.

### Weather Endpoints

#### GET `/weather/:city`
Get current weather for a specific city.

**Parameters:** `city` (string) - City name

**Response:**
```json
{
  "success": true,
  "data": {
    "city": "London",
    "temperature": 15.5,
    "humidity": 72,
    "windSpeed": 12,
    "condition": "Partly Cloudy",
    "aqi": 45
  }
}
```

#### GET `/weather/:city/forecast`
Get 5-day weather forecast.

**Parameters:** `city` (string) - City name

#### GET `/weather/:city/aqi`
Get Air Quality Index data.

### Location Endpoints

#### GET `/locations`
Get all saved locations (requires authentication).

#### POST `/locations`
Add a new saved location.

**Request Body:**
```json
{
  "name": "My Home",
  "latitude": 51.5074,
  "longitude": -0.1278,
  "city": "London"
}
```

#### DELETE `/locations/:id`
Remove a saved location.

### Alert Endpoints

#### GET `/alerts`
Get all configured alerts for the user.

#### POST `/alerts`
Create a new weather alert.

**Request Body:**
```json
{
  "cityName": "London",
  "metric": "temp",
  "condition": "greater_than",
  "threshold": 30,
  "isActive": true
}
```

**Supported Metrics:**
- `temp` - Temperature
- `humidity` - Humidity percentage
- `wind_speed` - Wind speed
- `aqi` - Air Quality Index

**Supported Conditions:**
- `greater_than` - Alert when value exceeds threshold
- `less_than` - Alert when value falls below threshold

#### DELETE `/alerts/:id`
Deactivate or delete an alert.

### Export Endpoints

#### POST `/export/pdf`
Generate and download weather data as PDF.

**Request Body:**
```json
{
  "city": "London",
  "format": "detailed",
  "includeAlerts": true,
  "includeForecast": true
}
```

### User Endpoints

#### GET `/user/profile`
Get current user profile (requires authentication).

#### PUT `/user/profile`
Update user profile information.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "newemail@example.com",
  "preferences": {
    "tempUnit": "celsius",
    "theme": "dark"
  }
}
```

---

## 🗄️ Database Models

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed with bcryptjs),
  preferences: {
    tempUnit: "celsius" | "fahrenheit",
    speedUnit: "kmh" | "mph",
    theme: "light" | "dark"
  },
  createdAt: Date,
  updatedAt: Date
}
```

### SavedLocation Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  name: String,
  city: String,
  latitude: Number,
  longitude: Number,
  isPrimary: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Alert Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  cityName: String,
  metric: "temp" | "humidity" | "wind_speed" | "aqi",
  condition: "greater_than" | "less_than",
  threshold: Number,
  isActive: Boolean,
  triggeredCount: Number,
  lastTriggeredAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### WeatherSnapshot Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  city: String,
  latitude: Number,
  longitude: Number,
  temperature: Number,
  humidity: Number,
  windSpeed: Number,
  condition: String,
  aqi: Number,
  uvIndex: Number,
  timestamp: Date,
  createdAt: Date
}
```

---

## 💻 Usage

### Starting the Application

**Development Mode** (with hot reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

The application will be accessible at `http://localhost:3000`

### Typical User Workflow

1. **Sign Up/Login**: Create account or authenticate
2. **Search Cities**: Search for weather in different cities
3. **Save Locations**: Bookmark favorite locations for quick access
4. **View Weather**: Check current conditions and forecasts
5. **Configure Alerts**: Set up notifications for weather changes
6. **Export Data**: Generate PDF reports of weather data
7. **Check Intelligence**: View advanced weather analysis

---

## 🎯 Key Features Explained

### 1. **Meteorological Precision**
Provides detailed atmospheric analysis with advanced weather modeling for precise forecasting.

### 2. **Weather Intelligence**
AI-powered insights into weather patterns, including trend analysis and predictive intelligence.

### 3. **Smart Alerts System**
Multi-threshold alert system that monitors:
- Temperature fluctuations
- Humidity changes
- Wind speed variations
- Air quality degradation

### 4. **Cyclone Tracking**
Real-time monitoring of severe weather events and storm systems with trajectory prediction.

### 5. **Data Vault**
Secure storage of historical weather data with archival and retrieval capabilities.

### 6. **PDF Export**
Generate formatted PDF reports of weather data for documentation and sharing.

---

## 🛠️ Development

### Running in Development Mode

```bash
npm run dev
```

This starts the server with Nodemon, which automatically restarts on file changes.

### Available Scripts

```bash
# Start production server
npm start

# Start development server with auto-reload
npm run dev

# Seed database with sample data
node dump-db.js
```

### Code Style

- **Backend**: ES6+ with modular structure
- **Frontend**: Vanilla JavaScript with component-based architecture
- **Naming**: camelCase for variables and functions, PascalCase for classes/models
- **Comments**: JSDoc for complex functions

### Adding New Routes

1. Create route file in `src/routes/`
2. Define endpoints with proper HTTP methods
3. Add authentication middleware where needed
4. Register route in `server.js`

Example:
```javascript
// src/routes/newfeature.js
import express from "express";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  // Your logic here
});

export default router;
```

Then in `server.js`:
```javascript
import newFeatureRoutes from "./src/routes/newfeature.js";
app.use("/api/newfeature", newFeatureRoutes);
```

---

## 🚀 Deployment

### Netlify Deployment

Configuration is provided in `netlify.toml`. Deploy using:

```bash
# Build and deploy
npm run build
netlify deploy

# OR deploy from Git
# Connect repository to Netlify dashboard
```

### Environment Variables in Production

Set the following environment variables in your deployment platform:

- `MONGODB_URI` - Production MongoDB connection string
- `WEATHER_API_KEY` - API key for weather data
- `JWT_SECRET` - Secure JWT signing key
- `NODE_ENV=production`

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t weatherscope .
docker run -p 3000:3000 --env-file .env weatherscope
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Code Standards

- Write descriptive commit messages
- Include comments for complex logic
- Test functionality before submitting PR
- Update documentation as needed

---

## 🐛 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running
```bash
# For local MongoDB
mongod

# OR use MongoDB Atlas connection string in .env
```

#### Missing API Key
```
Error: WEATHER_API_KEY is not defined
```
**Solution**: Add `WEATHER_API_KEY` to `.env` file

#### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: Change port in `.env` or kill existing process
```bash
# Find and kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

#### JWT Authentication Failures
**Solution**: Ensure JWT_SECRET is set in `.env` and tokens haven't expired

### Debugging

Enable verbose logging:
```bash
DEBUG=* npm run dev
```

Check MongoDB connection:
```bash
node -e "import mongoose from 'mongoose'; mongoose.connect(process.env.MONGODB_URI).then(() => console.log('Connected')).catch(err => console.error(err))"
```

---

## 📝 License

This project is licensed under the **MIT License** - see LICENSE file for details.

---

## 📞 Support

For issues, questions, or suggestions:

- **GitHub Issues**: [Open an issue](https://github.com/TheOrionGD/Zorynth-Radar/issues)
- **Discussions**: [Start a discussion](https://github.com/TheOrionGD/Zorynth-Radar/discussions)
- **Email**: Support through GitHub profile

---

## 🙏 Acknowledgments

- **Three.js** for 3D visualization capabilities
- **Tailwind CSS** for modern styling framework
- **MongoDB** for robust database solution
- **Express.js** for lightweight backend framework
- **Weather API** providers for real-time data

---

**Made with ❤️ by TheOrionGD**

**Last Updated**: June 2026

---

## 🔗 Quick Links

- [GitHub Repository](https://github.com/TheOrionGD/Zorynth-Radar)
- [Issues & Bug Reports](https://github.com/TheOrionGD/Zorynth-Radar/issues)
- [Discussions](https://github.com/TheOrionGD/Zorynth-Radar/discussions)

**Topics**: weather, meteorological, dashboard, nodejs, express, weather-app
