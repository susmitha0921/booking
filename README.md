# Appointment Booking System

A full-stack, responsive Appointment Booking application allowing users to register, log in, and book available appointment slots, while an admin can manage the slots and oversee all bookings. 

## 🚀 Tech Stack
- **Frontend**: React (Vite), React Router DOM, Axios, Context API, Vanilla CSS.
- **Backend**: Java 17, Spring Boot 3, Spring Web, Spring Data JPA, Spring Security (JWT authentication).
- **Database**: MySQL.

## 🌟 Features
### For Users:
- **Authentication**: JWT-based secure login and registration.
- **Dashboard**: View all available slots by date.
- **Book Appointments**: Easily book any available time slot.
- **My Appointments**: Track all personal upcoming and past bookings.

### For Admins:
- **Default Account**: Automatically creates `admin@example.com` / `admin` for easy initial setup.
- **Admin Dashboard**: Comprehensive overview of the system.
- **Slot Management**: Create, update, or remove availability slots.
- **Booking Oversight**: View all existing appointments made by all users across the platform.

## 🛠️ Prerequisites
- [Node.js](https://nodejs.org/en/) (v16+)
- [Java Development Kit](https://adoptium.net/) (v17)
- [Maven](https://maven.apache.org/)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)

## 💻 Running the Application Locally

### 1. Database Setup
Create a new MySQL database named `booking_db` (or whatever is specified in `application.properties`). The application uses Spring Data JPA to generate tables automatically.
```sql
CREATE DATABASE booking_db;
```

### 2. Run the Backend
Navigate to the `backend` folder, install standard dependencies, and run via Maven wrapper or standard Maven.
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
*(The backend typically runs on `http://localhost:8080`)*

### 3. Run the Frontend
Navigate to the `frontend` directory, install Node modules, and start the Vite dev server.
```bash
cd frontend
npm install
npm run dev
```
*(The Vite frontend runs on `http://localhost:5173`)*
