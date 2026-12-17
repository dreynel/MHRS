# MHRS
# ISATU Dumangas Campus Mini Hotel — Registration & Reservation System (MHRS)

A **100% Native PHP + MySQL 8.0** Web-Based Registration, Reservation, Front Desk Operations, and Executive Administration System for **Iloilo Science and Technology University (ISAT U) - Dumangas Campus Mini Hotel**.

---

## Technology Stack

- **Backend**: 100% Native PHP (`PDO` with prepared statements, Native PHP Sessions, Modular `Registry/` & `Modules/` Actions, Central REST/Query API Gateway)
- **Database**: **MySQL 8.0** (`C:\Program Files\MySQL\MySQL Server 8.0`, Database: `mhrs_db`, Port: `3306`)
- **Frontend**: HTML5, Tailwind CSS, Lucide Icons, Vanilla ES6+ JavaScript (`js/app.js` synchronized in real-time with MySQL 8.0)

---

## Project Architecture

```text
MHRS/
├── api/
│   ├── .htaccess                  # Clean URL Rewrite rules for API
│   └── index.php                  # Central Native PHP API Gateway & Dispatcher
├── config/
│   ├── db.php                     # Native PHP PDO MySQL 8.0 Connection & Auto-Initializer
│   ├── helpers.php                # JSON helpers, row formatters, Audit logger, State hydrator
│   └── session.php                # Native PHP Session & RBAC Role Manager
├── database/
│   ├── mhrs_db.sql                # MySQL 8.0 Schema & Institutional Seed Data
│   └── schema.sql                 # Full SQL Schema Reference
├── Registry/
│   ├── RoomRegistry/actions/      # Room Inventory CRUD & Housekeeping Status Actions
│   └── StaffRegistry/actions/     # Staff Provisioning & Status Toggle Actions
├── Modules/
│   ├── Audit/actions/             # Security Audit Trail Actions
│   ├── Dashboard/actions/         # Full MySQL 8.0 State Synchronization Action
│   ├── Discounts/actions/         # Institutional Discount Matrix Actions
│   ├── Inquiries/actions/         # Guest Contact Inquiry Actions
│   └── Reservations/actions/      # Online Booking, Walk-In, Payment Audit, Check-In/Out, Tracker
├── css/
│   └── custom.css                 # ISAT U Blue & Gold Institutional Styling
├── js/
│   └── app.js                     # Multi-Portal Frontend Client (100% MySQL 8.0 Backed)
├── .env                           # MySQL 8.0 Environment Configuration
├── index.php                      # Native PHP Main Entrypoint (Server-Side State Hydration)
├── index.html                     # Application Markup Template
├── login.php                      # Native PHP Staff & Executive Sign-In Portal
└── logout.php                     # Native PHP Session Sign-Out Script
```

---

## Database Setup (`MySQL 8.0`)

- **MySQL 8.0 Path**: `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe`
- **Database Name**: `mhrs_db`
- **Tables**:
  1. `rooms` — Campus hotel room & function hall inventory
  2. `reservations` — Guest bookings, folios, downpayments, balances, and GCash/Landbank references
  3. `staff` — RBAC staff accounts (`Admin`, `Receptionist`, `Night Auditor`, `Housekeeping Supervisor`)
  4. `discount_settings` — Institutional discount matrix (`faculty`, `student`, `alumni`, `partner`)
  5. `audit_logs` — Non-repudiation security audit trail
  6. `inquiries` — Public guest inquiries and messages

> **Auto-Provisioning**: `config/db.php` automatically creates `mhrs_db` and imports `database/mhrs_db.sql` if the database or tables do not exist yet.

---

## Default Staff & Admin Credentials (`login.php`)

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Executive Admin (Level 3)** | Dr. Roberto Mendoza | `r.mendoza@isatu.edu.ph` | `password123` |
| **Receptionist (Level 2)** | Maria Joy Ramos | `mj.ramos@isatu.edu.ph` | `password123` |
| **Receptionist (Level 2)** | Kevin Patrick Tan | `k.tan@isatu.edu.ph` | `password123` |
| **Night Auditor (Level 2)** | Elena Soriano | `e.soriano@isatu.edu.ph` | `password123` |
