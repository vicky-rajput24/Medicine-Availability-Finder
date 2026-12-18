# 🏥 MediFinder Backend API (Java Spring Boot + MySQL)

Welcome to the backend server for **MediFinder — Medicine Availability & Pharmacy Reservation System**.

---

## 🛠️ Technology Stack
- **Language**: Java 17+ (Compiled & tested with OpenJDK 26 / 17 LTS)
- **Framework**: Spring Boot 3.4.3
- **ORM & Data Access**: Spring Data JPA, Hibernate 6.6
- **Database**: MySQL 8.0+ / 9.x (with fallback zero-config H2 profile)
- **REST APIs**: Spring Web MVC with `@CrossOrigin`
- **Build Tool**: Apache Maven 3.9+
- **Packaged Artifact**: `backend/target/medifinder-backend-1.0.0.jar`

---

## 🗄️ Database Setup (MySQL)

1. Open **MySQL Workbench** or your MySQL command line client.
2. Execute the schema file located at `database/schema.sql`:
   ```sql
   SOURCE database/schema.sql;
   ```
3. (Optional) Populate with realistic seed data:
   ```sql
   SOURCE database/data.sql;
   ```
4. Update credentials in `backend/src/main/resources/application.properties` if your MySQL root password is not `root`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
   *(Or set the environment variable `DB_PASSWORD=YOUR_PASSWORD`)*

---

## 🚀 How to Run the Backend

### Option 1: Quick Run via One-Click Script (Recommended)
Simply double click or run:
```bash
# Starts with MySQL database
.\run-backend.bat

# OR starts with instant zero-config in-memory database
.\run-backend.bat h2
```

### Option 2: Run via Pre-built JAR
```bash
java -jar backend/target/medifinder-backend-1.0.0.jar
```

### Option 3: Run via Maven
```bash
cd backend
mvn spring-boot:run
```

The server starts at: **`http://localhost:8080`**  
Base API URL: **`http://localhost:8080/api`**

---

## 📡 REST API Endpoints Overview

### 1. Authentication (`/api/auth`)
- `POST /api/auth/login` — Login for `ADMIN`, `PHARMACY`, or `CUSTOMER`
- `POST /api/auth/register` — Register a customer or new pharmacy partner
- `GET /api/auth/customers` — Get list of registered customers (Admin)
- `PATCH /api/auth/customers/{id}/status` — Toggle customer active / suspended status
- `DELETE /api/auth/customers/{id}` — Delete customer account

### 2. Medicines Catalog (`/api/medicines`)
- `GET /api/medicines` — Get all available medicines
- `GET /api/medicines/{id}` — Get single medicine details
- `GET /api/medicines/search?q={query}` — Live search medicines by name/keyword
- `GET /api/medicines/pharmacy/{pharmacyId}` — List medicines by pharmacy ID
- `GET /api/medicines/pharmacy-name?name={name}` — List medicines by pharmacy name
- `POST /api/medicines` — Add new medicine to inventory
- `PUT /api/medicines/{id}` — Update medicine details or stock
- `DELETE /api/medicines/{id}` — Delete medicine

### 3. Pharmacies (`/api/pharmacies`)
- `GET /api/pharmacies` — List all pharmacy partners
- `GET /api/pharmacies/{id}` — Get pharmacy details
- `POST /api/pharmacies` — Register a new pharmacy store
- `PATCH /api/pharmacies/{id}/status` — Approve or suspend pharmacy

### 4. Reservations & Orders (`/api/reservations` & `/api/orders`)
- `GET /api/reservations` — List all reservations
- `GET /api/reservations/customer?email={email}` — Get customer reservations
- `GET /api/reservations/pharmacy?name={name}` — Get pharmacy bookings
- `POST /api/reservations` — Create reservation & automatically deduct stock
- `PATCH /api/reservations/{id}/payment` — Verify UPI reference number (UTR) & update status
- `GET /api/orders` — List fulfillment orders
- `PATCH /api/orders/{id}/status` — Update order shipping/delivery status

### 5. Payments & Transactions (`/api/payments`)
- `GET /api/payments` — Get all payment transactions
- `POST /api/payments` — Record new transaction

### 6. Inventory & Stock Logs (`/api/inventory`)
- `GET /api/inventory` — List all stock movement logs
- `POST /api/inventory/sale` — Record sale transaction
- `POST /api/inventory/purchase` — Record wholesale inventory purchase

### 7. Admin Dashboard & Operations (`/api/admin`)
- `GET /api/admin/summary` — Real-time analytics, total revenue, counts & KPIs
- `GET /api/admin/complaints` — List support tickets
- `PATCH /api/admin/complaints/{id}/status` — Resolve complaint
- `GET /api/admin/broadcasts` — List notification broadcasts
- `POST /api/admin/broadcasts` — Publish platform announcement
- `GET /api/admin/logs` — Security & user audit trail
- `GET /api/admin/settings` — Platform configuration settings
- `POST /api/admin/settings` — Update platform settings

---

## 🌐 Frontend Integration
The frontend includes `frontend/api.js` which automatically connects to `http://localhost:8080/api`. If the backend server is temporarily not started, the frontend automatically falls back to local data gracefully.
