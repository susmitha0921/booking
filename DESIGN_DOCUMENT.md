# Design Document: Appointment Booking System

## 1. System Architecture
The application utilizes a classic 3-tier RESTful architecture:
- **Presentation Layer**: A React SPA (Single Page Application) initialized with Vite, interacting with the backend via HTTP REST protocols using `axios`.
- **Business/Application Layer**: A Java Spring Boot REST API orchestrating business logic and authentication.
- **Data Persistence Layer**: A MySQL relational database interacting with Spring Boot via Hibernate / Spring Data JPA.

## 2. Database Schema (Domain Models)

The core entities modeled in the persistence layer involve:

### `User`
- **id** (Primary Key)
- **name**, **email**, **password**
- **role** (`Role` Enum: `USER`, `ADMIN`) - Used for Role-Based Access Control (RBAC).

### `Slot`
- **id** (Primary Key)
- **date** (LocalDate)
- **time** (LocalTime)
- **status** (`SlotStatus` Enum: `AVAILABLE`, `BOOKED`)

### `Appointment`
- **id** (Primary Key)
- **user_id** (Foreign Key to `User`)
- **slot_id** (Foreign Key to `Slot`)
- **status** (`Status` Enum: `CONFIRMED`, `CANCELLED`)
- **createdAt** (Timestamp)

## 3. Security and Authentication
The backend enforces security using **Spring Security** combined with **JSON Web Tokens (JWT)**.
- Public `/api/auth/**` endpoints allow for Login and Registration.
- Protected endpoints ensure incoming requests have a valid Bearer token embedded in their `Authorization` header.
- **RBAC**: Administrative routes (`/api/admin/**`) require the user to have explicitly the `ROLE_ADMIN` privilege embedded inside their JWT payload. Standard users hit `/api/appointments/**`.

## 4. REST API Endpoints Overview

| Scope | Method | Endpoint | Description |
|---|---|---|---|
| Authn | `POST` | `/api/auth/signup` | Registers a new standard User. |
| Authn | `POST` | `/api/auth/login` | Authenticates User/Admin and returns JWT. |
| User | `GET` | `/api/appointments/slots` | Retrieves all available slots. |
| User | `POST` | `/api/appointments/book` | Books a specific slot. |
| User | `GET` | `/api/appointments/my-appointments`| Gets all bookings for the active user. |
| Admin | `GET` | `/api/admin/slots` | Overviews managed & upcoming slots. |
| Admin | `POST` | `/api/admin/slots` | Creates new slots. |
| Admin | `GET` | `/api/admin/appointments` | Lists appointments for all users. |

## 5. UI Application Flow (Frontend Modules)
The frontend application maintains state globally (e.g. Authentication status via `AuthContext`) to control Private routing:
1. **Unauthenticated Module**: Users arrive, read about the project, and can access `Login.jsx` & `Register.jsx`.
2. **Authenticated Module (USER)**: Upon valid JWT reception, standard users access `Dashboard.jsx` to book slots and `MyAppointments.jsx` to view tracking.
3. **Authenticated Module (ADMIN)**: Admins are routed to `AdminDashboard.jsx`, rendering special components for creating standard availability blocks and viewing master booking ledgers.
