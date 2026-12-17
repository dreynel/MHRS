# Hostinger Deployment Guide for MHRS
### ISAT U Dumangas Campus Mini Hotel Reservation System

This guide outlines the exact steps to deploy the **MHRS** web application to **Hostinger** (Shared Hosting, Cloud Hosting, or cPanel/hPanel) without path errors, database connection issues, or permission bugs.

---

## 1. Why `localhost/mhrs/admin` Redirected to `http://localhost/D:/xampp/htdocs/MHRS/admin/`

### Root Cause
In Apache on Windows XAMPP, a per-directory `.htaccess` rewrite rule existed:
```apache
RewriteRule ^admin$ admin/ [R=301,L]
```
When Apache encounters a relative substitution target (`admin/`) in a per-directory context without an explicit `RewriteBase`, `mod_rewrite` automatically prepends the physical filesystem directory path (`D:/xampp/htdocs/MHRS/`). When combined with `[R=301]`, Apache on Windows interprets the drive letter `D:/` as the URL path and redirects the browser to:
`http://localhost/D:/xampp/htdocs/MHRS/admin/`

### The Solution (Already Implemented)
Apache and LiteSpeed (used by Hostinger) include a built-in module called `mod_dir` with `DirectorySlash On` enabled by default. `mod_dir` automatically and canonically redirects `/admin` to `/admin/` while preserving the exact URL host and subdirectories.

The problematic `RewriteRule` has been removed from [`.htaccess`](file:///d:/xampp/htdocs/MHRS/.htaccess). Now:
- `http://localhost/mhrs/admin` redirects natively to `http://localhost/mhrs/admin/` (HTTP 301 -> HTTP 200).
- On Hostinger, visiting `https://yourdomain.com/admin` will cleanly resolve to `https://yourdomain.com/admin/`.
- In addition, [`.htaccess`](file:///d:/xampp/htdocs/MHRS/.htaccess) now blocks public access to sensitive files (`.env`, `mhrs_db.sql`, logs) with `403 Forbidden`.

---

## 2. Hostinger Pre-Deployment Checklist

| Item | Requirement | Verification Status |
| :--- | :--- | :--- |
| **PHP Version** | PHP 7.4, 8.0, 8.1, 8.2, or 8.3 | Supported with built-in PHP polyfills |
| **PHP Extensions** | `pdo`, `pdo_mysql`, `json`, `mbstring`, `session` | Standard on Hostinger |
| **Web Server** | LiteSpeed / Apache 2.4+ | Protected via updated `.htaccess` |
| **Database** | MySQL 8.0 / MariaDB 10.4+ | Schema ready in `mhrs_db.sql` |
| **File Permissions** | `uploads/` write access | `chmod 755` (or `777` if required) |

---

## 3. Step-by-Step Deployment Instructions

### Step 1: Create Database in Hostinger hPanel
1. Log into your **Hostinger hPanel**.
2. Go to **Databases** > **Management** > **Create a New MySQL Database and Database User**:
   - **Database Name**: e.g., `u123456789_mhrs`
   - **Username**: e.g., `u123456789_mhrsuser`
   - **Password**: Enter a strong password (copy and save this).
3. Click **Create**.

### Step 2: Import Database Schema & Seeds
1. In Hostinger hPanel under **Databases**, click **Enter phpMyAdmin** next to your newly created database.
2. Click the **Import** tab.
3. Click **Choose File** and select [`mhrs_db.sql`](file:///d:/xampp/htdocs/MHRS/mhrs_db.sql) (or `database/mhrs_db.sql`).
4. Click **Go** / **Import** at the bottom.
5. Verify that all tables are created:
   - `rooms` (with `has_bathtub` column)
   - `reservations` (with `user_id` column)
   - `users` (Guest accounts & authentication)
   - `user_otps` (Brevo email 6-digit OTP verification codes)
   - `staff` (Admin & Receptionist profiles)
   - `discount_settings`
   - `payment_settings`
   - `gallery`
   - `audit_logs`
   - `inquiries`

### Step 3: Upload Files to `public_html`
You can upload via **Hostinger File Manager** or **FTP (FileZilla)**:
1. Compress the contents of the `MHRS/` folder into a `.zip` archive (do not zip the parent folder; zip the contents so `index.php` is directly inside `public_html`).
2. In Hostinger File Manager, navigate to `public_html/`.
3. Upload the `.zip` file and extract it.
4. Ensure the file structure looks like this:
   ```text
   public_html/
   ├── .env
   ├── .htaccess
   ├── index.php
   ├── index.html
   ├── login.php         # Dedicated Guest Sign In Page
   ├── signup.php        # Dedicated Guest Sign Up & Brevo OTP Verification Page
   ├── logout.php
   ├── isatu.png
   ├── mhrs_db.sql
   ├── admin/
   │   └── index.php     # Dedicated Staff & Admin Portal Gateway
   ├── api/
   │   ├── .htaccess
   │   └── index.php
   ├── config/
   │   ├── db.php
   │   ├── helpers.php
   │   └── session.php
   ├── css/
   │   └── custom.css
   ├── images/
   │   ├── deluxe_room_1.jpg
   │   ├── deluxe_room_2.jpg
   │   ├── deluxe_room_3.jpg
   │   ├── deluxe_suite.png
   │   ├── function_hall.jpg
   │   ├── hero.png
   │   ├── logo.png
   │   └── standard_room.png
   ├── js/
   │   └── app.js
   ├── Modules/
   │   ├── Audit/
   │   ├── Dashboard/
   │   ├── Discounts/
   │   ├── Gallery/
   │   ├── Inquiries/
   │   ├── Reservations/
   │   └── Settings/
   ├── Registry/
   │   ├── RoomRegistry/
   │   └── StaffRegistry/
   └── uploads/
       ├── gallery/
       ├── receipts/
       └── rooms/
   ```

### Step 4: Configure `.env` on Hostinger
In Hostinger File Manager, edit `.env` in `public_html/`:
```env
APP_NAME="ISATU Dumangas Campus Mini Hotel Registration & Reservation System"
APP_ENV=production
APP_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=u123456789_mhrs
DB_USERNAME=u123456789_mhrsuser
DB_PASSWORD=YourHostingerPasswordHere

# Brevo (Sendinblue) Transactional Email Service
BREVO_API_KEY="your-brevo-api-key"
BREVO_SMTP_HOST="smtp-relay.brevo.com"
BREVO_SMTP_PORT=587
BREVO_SMTP_LOGIN="your-brevo-login"
BREVO_SMTP_PASSWORD=""
BREVO_SENDER_NAME="ISAT U Dumangas Mini Hotel"
BREVO_SENDER_EMAIL="your-verified-email@domain.com"
```
> [!IMPORTANT]
> On Hostinger shared hosting, `DB_HOST` is almost always `localhost`.

### Step 5: Verify Permissions on `uploads/`
Ensure the web server can write uploaded files:
1. In Hostinger File Manager, right-click the `uploads/` folder and select **Permissions**.
2. Set permissions to `755` (or `775` / `777` if Hostinger runs under a separate web user).
3. Apply recursively to child folders:
   - `uploads/gallery/`
   - `uploads/receipts/`
   - `uploads/rooms/`

### Step 6: Test All Key URLs
1. **Guest Landing Page**: `https://yourdomain.com/` (or `http://localhost/mhrs/`)
   - Check room cards (Room 3 has Bathtub badge; Rooms 1 & 2 do not).
   - Test Step 1 to Step 3 booking (Step 3 defaults to Cash on Arrival).
2. **Admin Gateway (Without Slash)**: `https://yourdomain.com/admin`
   - Confirm it seamlessly redirects to `https://yourdomain.com/admin/`.
   - Sign in with:
     - Email: `r.mendoza@isatu.edu.ph`
     - Password: `password123`
3. **Admin Payment Switch**:
   - Navigate to **Payment Gateways** tab in Admin.
   - Toggle GCash ON or OFF as needed and click **Save Gateway Settings**.
4. **Security Check**:
   - Try navigating to `https://yourdomain.com/.env` -> must return **403 Forbidden**.
   - Try navigating to `https://yourdomain.com/mhrs_db.sql` -> must return **403 Forbidden**.
