<!--
# MHRS — System Updates & Implementation Plan

> **Note:** This document is intentionally commented out for planning and review.
> Uncomment individual sections (remove `<!--` and `-->`) as needed.

---

## Requested System Updates

### 1. Online Payment Options
The online payment system will have two payment options:
- **E-wallet** – Customers can pay using an electronic wallet (e.g., GCash / Maya).
- **On-site payment (Cashier)** – Customers can pay directly at the hotel cashier / front desk.

### 2. Graph Reports
The system will provide graphical reports to help the admin monitor hotel transactions and activities.
The reports will include:
- **Sales** – Daily, weekly, and monthly sales.
- **Most Used Room** – Shows which room is frequently booked and identifies the most popular room based on reservations.
- **Bookings** – Displays the number of room bookings.
- **Payments** – Shows payment transactions.

### 3. Admin Discount Management
- The admin can change or update the discount rate.
- When the admin changes the discount percentage or amount, the system should automatically update the discount applied to the reservation.

### 4. Customer Identification
- Customers must upload a valid ID or proof of identity.
- The system will automatically add the customer's information after the required details or identification are submitted.

### 5. Reservation Policy
- The system should display the reservation policies before customers confirm their bookings.
- Customers should be able to review the rules and requirements before proceeding with their reservations.

### 6. Room Monitoring and Maintenance
The system should have a calendar for monitoring room availability and maintenance schedules.
- If a room is under maintenance, the system should display it on the calendar.
- The room should not be available for booking while under maintenance.
- If something unexpected happens to a room, the admin or receptionist should be able to update its status.
- The system should help the staff contact customers who are scheduled to check in if an issue occurs with their reserved room.

---

## Implementation Plan (Tailored to MHRS PHP + MySQL 8.0 Codebase)

### Phase 1: Database Schema Updates (`database/mhrs_db.sql` & `config/db.php`)
1. **Payment Settings (`payment_settings`)**:
   - Standardize active keys to `ewallet_enabled` (mapped with `gcash_enabled`) and `onsite_cashier_enabled` (mapped with `cash_enabled`).
   - Add `reservation_policy_terms` (TEXT/LONGTEXT) or a dedicated `reservation_policies` table for editable reservation rules.
2. **Discounts (`discount_settings` & `reservations`)**:
   - Add `discount_type ENUM('percent', 'fixed') NOT NULL DEFAULT 'percent'` and `discount_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00` to `discount_settings`.
   - Add `discount_type` and `discount_amount` columns to `reservations` for accurate fixed-amount and percentage folio tracking.
3. **Customer Identification (`users` & `reservations`)**:
   - Add `id_type VARCHAR(50)`, `id_number VARCHAR(100)`, `valid_id_image VARCHAR(255)`, and `id_verified TINYINT(1) DEFAULT 0` to `users` and `reservations`.
   - Add `policy_accepted TINYINT(1) DEFAULT 0` and `policy_accepted_at DATETIME NULL` to `reservations`.
4. **Room Maintenance Schedule (`room_maintenance`)**:
   - Create `room_maintenance` table:
     - `id` (INT AUTO_INCREMENT PK)
     - `room_id` (VARCHAR(32), FK/indexed to `rooms.id`)
     - `start_date` (DATE NOT NULL)
     - `end_date` (DATE NOT NULL)
     - `issue_type` (ENUM('Scheduled', 'Unexpected') DEFAULT 'Scheduled')
     - `reason` (VARCHAR(255) NOT NULL)
     - `notes` (TEXT)
     - `status` (ENUM('Scheduled', 'In Progress', 'Resolved') DEFAULT 'Scheduled')
     - `reported_by` (VARCHAR(150))
     - `created_at` / `updated_at` (TIMESTAMP)

---

### Phase 2: Feature 1 — Online Payment Options (E-Wallet & On-Site Cashier)
- **Backend**:
  - Update `Modules/Settings/actions/update_payment_settings.php` and `get_payment_settings.php` to manage the two supported options: **E-Wallet** and **On-site Payment (Cashier)**.
  - Update `Modules/Reservations/actions/create_reservation.php` to validate `paymentMethod` strictly against `['ewallet', 'cashier']` (maintaining backward compatibility with `'gcash'` / `'cash'` records) and enforce receipt upload / reference number when E-Wallet is chosen.
- **Frontend (`index.html`, `js/app.js`)**:
  - Update the Guest Reservation payment step to show two clear selectable cards:
    1. **E-Wallet** (displays e-wallet QR/account details, reference number input, and proof-of-payment upload).
    2. **On-site Payment (Cashier)** (marks reservation for cashier settlement upon arrival).
  - Update the Admin Payment Settings panel to toggle E-Wallet and On-site Cashier availability.

---

### Phase 3: Feature 3 — Admin Discount Management (Auto-Update)
- **Backend**:
  - Update `Modules/Discounts/actions/save_discounts.php`:
    - Accept both percentage (`percent`) and fixed amount (`fixed`) discount configurations.
    - When an admin updates a discount rate, automatically recalculate `discount_percent`, `discount_amount`, `total_amount`, and `balance` for active `Pending` (unsettled) reservations matching that affiliation category.
    - Log all rate changes and affected reservation recalculations in `audit_logs`.
  - Update `Modules/Reservations/actions/create_reservation.php` to compute discounts dynamically using `discount_type` (`percent` vs `fixed`).
- **Frontend (`index.html`, `js/app.js`)**:
  - Update the Admin Discount Matrix UI to allow selecting Percentage (`%`) or Fixed Amount (`₱`) per category.
  - Refresh global app state after saving so the guest booking calculator and reservation tables immediately reflect updated discounts.

---

### Phase 4: Feature 4 — Customer Identification & Auto-Population
- **Storage**:
  - Create `uploads/ids/` directory with file type/size validation (JPG, PNG, WEBP, PDF; max 5MB).
- **Backend**:
  - Update `Modules/UserAuth/actions/send_otp.php` & `verify_otp.php` (and `Modules/Reservations/actions/create_reservation.php`) to accept and store valid ID uploads (`id_type`, `id_number`, `valid_id_image`).
  - Automatically create/update the customer's profile record (`users`) once their details and valid ID are submitted, and auto-populate customer details (`guest_name`, `email`, `phone`, `affiliation`, `valid_id_image`) into reservations.
- **Frontend (`signup.php`, `index.html`, `js/app.js`)**:
  - Add a required Valid ID / Proof of Identity upload dropzone with image preview during registration and booking (if not already uploaded).
  - Auto-fill reservation form fields from the logged-in/submitted customer profile.
  - Add a "View Valid ID" preview modal for Receptionist and Admin verification.

---

### Phase 5: Feature 5 — Reservation Policy Confirmation
- **Backend**:
  - Serve reservation policy content through `Modules/Dashboard/actions/get_state.php` and `Modules/Settings/actions/get_payment_settings.php`.
  - Enforce `policyAccepted === true` in `Modules/Reservations/actions/create_reservation.php` and store `policy_accepted = 1`, `policy_accepted_at = NOW()`.
- **Frontend (`index.html`, `js/app.js`)**:
  - Display a structured **Reservation Policy** panel/modal (Check-in/Check-out times, Payment & Deposit rules, Cancellation/No-show terms, Valid ID requirement, Hotel House Rules) prior to final booking confirmation.
  - Require the customer to check **"I have read and agree to the Reservation Policy"** before enabling the final Confirm Reservation button.

---

### Phase 6: Feature 2 — Admin Graph Reports
- **Library**:
  - Include **Chart.js** via CDN in `index.html`.
- **Backend**:
  - Create `Modules/Reports/actions/get_reports.php` and register `case 'reports':` in `api/index.php` (Admin RBAC protected).
  - Return aggregated datasets from `reservations` and `rooms`:
    - **Sales**: Daily (last 14–30 days), Weekly (last 8–12 weeks), and Monthly (last 12 months) totals.
    - **Most Used Room**: Ranked booking count and revenue per room.
    - **Bookings**: Booking volume over time and breakdown by status (`Pending`, `Approved`, `Checked-in`, `Completed`, `Cancelled`).
    - **Payments**: Transaction counts & totals grouped by method (`E-Wallet` vs `On-site Cashier`) and payment status (`Paid`, `Downpayment`, `Pending`).
- **Frontend (`index.html`, `js/app.js`)**:
  - Add a **Graph Reports & Analytics** section in the Admin Portal with period filters (`Daily`, `Weekly`, `Monthly`) and responsive Chart.js visualizations (Line/Bar for Sales & Bookings, Horizontal Bar for Most Used Room, Doughnut/Bar for Payments).

---

### Phase 7: Feature 6 — Room Monitoring, Maintenance Calendar & Guest Contact
- **Library**:
  - Include **FullCalendar** via CDN in `index.html` (or build a responsive monthly/timeline grid).
- **Backend**:
  - Create `Modules/Maintenance/actions/`:
    - `get_calendar_events.php` — Returns combined room bookings and maintenance schedules for the calendar.
    - `save_maintenance.php` — Creates/updates scheduled or unexpected maintenance blocks (accessible to Admin & Receptionist).
    - `resolve_maintenance.php` — Marks maintenance as resolved and restores room status to `Available`.
    - `notify_affected_guests.php` — Uses existing `Modules/Notifications/BrevoEmailService.php` to email affected guests about room issues/reassignments and logs the outreach in `audit_logs`.
  - Register `case 'maintenance':` in `api/index.php`.
  - Update `Modules/Reservations/actions/create_reservation.php` to block bookings whose dates overlap any active `room_maintenance` schedule (in addition to `rooms.status === 'Maintenance'`).
  - Update `Registry/RoomRegistry/actions/update_room_status.php` to return a list of upcoming affected reservations (`Pending`, `Approved`, `Confirmed`) whenever a room is flagged as `Maintenance` due to an unexpected issue.
- **Frontend (`index.html`, `js/app.js`)**:
  - Add a **Room Availability & Maintenance Calendar** tab in both Admin and Receptionist portals, color-coded by status (Available, Booked, Checked-in, Under Maintenance).
  - Add a quick **"Report Unexpected Room Issue / Set Maintenance"** modal for Admin & Receptionist.
  - Display an **"Affected Guests"** drawer/modal listing guests scheduled to check into the affected room with:
    - Guest Name, Reference Code, Check-in Date, Phone (`tel:` link), Email (`mailto:` link).
    - One-click **"Send Advisory Email"** button (via Brevo) with editable message template.
    - Quick room reassignment action if another room is available.

---

### Phase 8: Verification & Testing
1. Verify online booking flow end-to-end: Valid ID upload -> Policy acceptance -> E-Wallet / On-site Cashier selection -> Confirmation.
2. Test Admin discount updates (percentage & fixed amount) and verify live recalculation on pending reservations and new bookings.
3. Verify Chart.js reports render accurately across Daily, Weekly, and Monthly filters with real MySQL data.
4. Test scheduling maintenance and triggering an unexpected room issue: confirm calendar display, booking block enforcement, affected-guest detection, and Brevo email dispatch.
-->
