# MediDrone — Drone-Based Medical Delivery System

A full-stack web application for managing drone-based medical deliveries with real-time tracking.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Java Spring Boot 3.2
- **Real-time**: WebSocket (STOMP over SockJS)
- **Storage**: In-memory (ArrayList / HashMap) — no database required

---

## Project Structure

```
drone-medical/
├── backend/          # Spring Boot application
│   ├── pom.xml
│   └── src/main/java/com/dronemedical/
│       ├── DroneMedicalApplication.java
│       ├── config/         # CORS, WebSocket config
│       ├── controller/     # REST endpoints
│       ├── model/          # Data models
│       └── service/        # Business logic + DataStore
└── frontend/         # React TypeScript app
    ├── package.json
    └── src/
        ├── App.tsx
        ├── pages/          # Dashboard, Requests, Drones, Deliveries
        ├── components/     # Sidebar, DroneMap, Timeline, etc.
        ├── contexts/       # Auth, Toast
        ├── hooks/          # WebSocket hook
        ├── services/       # API client
        └── types/          # TypeScript interfaces
```

---

## Running the Application

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+
- npm 9+

---

### 1. Start the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs on: **http://localhost:8080**

---

### 2. Start the Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

---

## Demo Login Credentials

| Role     | Username       | Password      |
|----------|---------------|---------------|
| Admin    | admin          | admin123      |
| Hospital | city_hospital  | hospital123   |
| Hospital | apollo_hospital| hospital123   |
| Supplier | medisupply     | supplier123   |
| Supplier | pharmalink     | supplier123   |

---

## Features

### Admin
- KPI overview: total drones, active deliveries, pending requests
- Live SVG drone map with animated positions
- View all requests and deliveries
- Update drone statuses

### Hospital
- Create medical supply requests (medicine type, quantity, urgency)
- Track delivery status with vertical timeline
- View inventory stock levels
- Live delivery map

### Supplier
- Incoming request queue — Accept or Reject
- Step-by-step workflow: Pack → Assign Drone → Dispatch → Mark Delivered
- Drone assignment modal showing idle drones
- Fleet monitoring map

### System
- WebSocket live drone movement (updates every 3 seconds)
- Notification bell with unread count
- Toast alerts on status changes
- Role-based routing and access control
- All data stored in-memory — no database needed

---

## API Endpoints

```
POST   /login
GET    /drones
PUT    /drones/{id}
GET    /requests
POST   /requests
PUT    /requests/{id}
GET    /deliveries
POST   /deliveries
PUT    /deliveries/{id}
GET    /notifications?role=ADMIN&userId=u1
PUT    /notifications/read

WebSocket: ws://localhost:8080/ws
  - Subscribe /topic/drones        → live drone positions
  - Subscribe /topic/notifications → real-time notifications
```
