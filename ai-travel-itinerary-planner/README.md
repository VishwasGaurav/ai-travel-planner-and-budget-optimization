# AI Travel Planner and Budget Optimization

**Smart Trip Planning | Personalized Itineraries | Budget Optimization**

## 📌 Project Overview

AI Travel Planner and Budget Optimization is a web-based travel planning application designed to help users create personalized travel itineraries according to their destination, travel dates, budget, interests, group type, and preferred travel pace.

The application generates day-by-day travel plans and provides an estimated budget breakdown to help users plan their trips efficiently and economically.

This project uses a React-based frontend and a Node.js + Express backend with a rule-based demo itinerary generation system.

## ✨ Key Features

- 🌍 Destination-based travel planning
- 📅 Personalized travel itinerary generation
- 💰 Budget estimation and optimization
- 🏨 Accommodation budget allocation
- 🚗 Transportation cost estimation
- 🍔 Food and activities budget breakdown
- ⚠️ Budget warnings and lower-cost suggestions
- 👥 Group-based travel preferences
- 🎯 Interest-based trip customization
- 💾 Save generated travel plans in browser storage
- 📱 Responsive and user-friendly interface

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | REST API development |
| CSS | User interface styling |
| Browser Local Storage | Saving travel plans |

## 📂 Project Structure

```text
ai-travel-itinerary-planner/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── index.js
│   │   └── planner.js
│   └── package.json
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js (version 18 or above)
- npm
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/VishwasGaurav/ai-travel-planner-and-budget-optimization.git
```

### Step 2: Open the Project Folder

```bash
cd ai-travel-planner-and-budget-optimization/ai-travel-itinerary-planner
```

### Step 3: Install Dependencies

```bash
npm run install:all
```

### Step 4: Start the Application

```bash
npm run dev
```

Open the local frontend URL:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:5000
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| POST | `/api/plan` | Generate travel itinerary |

## 🎯 Project Objectives

1. Simplify the travel planning process.
2. Generate personalized travel itineraries.
3. Help users manage travel expenses.
4. Provide budget-friendly travel recommendations.
5. Improve the overall travel planning experience.

## 🚀 Future Scope

- Integration with advanced AI-based itinerary generation.
- Real-time flight and hotel price integration.
- Google Maps API integration.
- Weather-based travel recommendations.
- User authentication and profile management.
- MongoDB database integration.
- Multi-destination trip planning.

## 👨‍💻 Developer

**Vishwas Gaurav**

GitHub: https://github.com/VishwasGaurav

## 📜 License

This project is developed for educational and academic purposes.

---

**AI Travel Planner and Budget Optimization**  
*Plan Smarter. Travel Better. Spend Wisely.*
