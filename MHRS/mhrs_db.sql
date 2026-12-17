-- ============================================================================
-- ISAT U Dumangas Campus Mini Hotel Reservation System (MHRS)
-- Latest Database Dump (XAMPP / MySQL 8.0 / Hostinger phpMyAdmin Compatible)
-- Generated: 2026-12-17 08:08:07 PST
-- Charset: utf8mb4_unicode_ci
-- ============================================================================

SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
SET time_zone = '+08:00';
START TRANSACTION;

-- ----------------------------------------------------------------------------
-- Table structure for table `audit_logs`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `audit_logs`;
CREATE TABLE `audit_logs` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `log_code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `timestamp_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_label` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `action` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'info',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_audit_created` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `audit_logs` (44 rows)
INSERT INTO `audit_logs` (`id`, `log_code`, `timestamp_label`, `user_label`, `action`, `type`, `created_at`) VALUES
('1', 'log-1', '2026-08-25 08:00 AM', 'Maria Joy Ramos (Front Desk)', 'Desk Shift Initialized (Morning Shift 6AM - 2PM)', 'shift', '2026-10-13 13:23:44'),
('2', 'log-2', '2026-08-25 08:45 AM', 'Maria Joy Ramos (Front Desk)', 'Processed Check-in for Prof. Maria Santos (Ref: ISATU-MH-2026-9812). Room rm-201 marked Occupied.', 'checkin', '2026-10-13 13:23:44'),
('3', 'log-3', '2026-08-25 09:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Audited Institutional Rate Matrix: Faculty discount set to 20%, Student set to 20%.', 'admin', '2026-10-13 13:23:44'),
('4', 'log-1791934251223', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 07:30:51'),
('5', 'log-1791934251280', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 07:30:51'),
('6', 'log-1791934251335', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 07:30:51'),
('7', 'log-1791934251365', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 07:30:51'),
('8', 'log-1791934251407', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 07:30:51'),
('9', 'log-1791934268136', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 07:31:08'),
('10', 'log-1791934268170', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 07:31:08'),
('11', 'log-1791934268188', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 07:31:08'),
('12', 'log-1791934268209', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 07:31:08'),
('13', 'log-1791934268259', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 07:31:08'),
('14', 'log-1791934308728', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 07:31:48'),
('15', 'log-1791934308743', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 07:31:48'),
('16', 'log-1791934308777', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 07:31:48'),
('17', 'log-1791934308825', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 07:31:48'),
('18', 'log-1791934308866', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 07:31:48'),
('19', 'log-1791934895187', 'Oct 14, 2026 01:41 AM', 'Maria Joy Ramos (Receptionist)', 'Staff member Maria Joy Ramos (Receptionist) authenticated into Front Desk Receptionist Portal.', 'auth', '2026-10-14 07:41:35'),
('20', 'log-1791934895287', 'Oct 14, 2026 01:41 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 07:41:35'),
('21', 'log-1791934895323', 'Oct 14, 2026 01:41 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed out.', 'auth', '2026-10-14 07:41:35'),
('22', 'log-1791934942381', 'Oct 14, 2026 01:42 AM', 'Maria Joy Ramos (Receptionist)', 'Staff member Maria Joy Ramos (Receptionist) authenticated into Front Desk Receptionist Portal.', 'auth', '2026-10-14 07:42:22'),
('23', 'log-1791934942516', 'Oct 14, 2026 01:42 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 07:42:22'),
('24', 'log-1791934942561', 'Oct 14, 2026 01:42 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed out.', 'auth', '2026-10-14 07:42:22'),
('25', 'log-1791939171886', 'Oct 14, 2026 08:52 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 08:52:51'),
('26', 'log-1791940425494', 'Oct 14, 2026 03:13 AM', 'Maria Joy Ramos (Receptionist)', 'Staff member Maria Joy Ramos (Receptionist) authenticated into Front Desk Receptionist Portal.', 'auth', '2026-10-14 09:13:45'),
('27', 'log-1791940425598', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 09:13:45'),
('28', 'log-1791940425643', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed out.', 'auth', '2026-10-14 09:13:45'),
('29', 'log-1791940434902', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 09:13:54'),
('30', 'log-1791940434921', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 09:13:54'),
('31', 'log-1791940434957', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 09:13:54'),
('32', 'log-1791940435000', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 09:13:55'),
('33', 'log-1791940435033', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 09:13:55'),
('34', 'log-1791945650249', 'Oct 14, 2026 04:40 AM', 'Guest Web Portal', 'Guest Engr. Juan Dela Cruz created reservation ISATU-MH-2026-3817 for Mini Hotel Deluxe Room 1 (Downpayment (50%), Deposited ₱1,200)', 'guest', '2026-10-14 10:40:50'),
('35', 'log-1791945650345', 'Oct 14, 2026 04:40 AM', 'Guest Web Portal', 'Guest Dr. Maria Clara created reservation ISATU-MH-2026-3034 for Mini Hotel Deluxe Room 2 (Full Payment (100%), Deposited ₱3,600)', 'guest', '2026-10-14 10:40:50'),
('36', 'log-1791964594794', 'Oct 14, 2026 03:56 PM', 'Guest Web Portal', 'Guest Engr. Carlos Mendoza created reservation ISATU-MH-2026-API445 for Mini Hotel Deluxe Room 2 (Downpayment (50%), Deposited ₱1,200)', 'guest', '2026-10-14 15:56:34'),
('37', 'log-1792334641959', 'Oct 18, 2026 10:44 PM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-18 22:44:01'),
('38', 'log-1792336938434', 'Oct 18, 2026 11:22 PM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed out.', 'auth', '2026-10-18 23:22:18'),
('39', 'log-1792336945202', 'Oct 18, 2026 11:22 PM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-18 23:22:25'),
('40', 'log-1797490789929', 'Dec 17, 2026 07:59 AM', 'Maria Joy Ramos (Receptionist)', 'Staff member Maria Joy Ramos (Receptionist) signed in.', 'auth', '2026-12-17 14:59:49'),
('41', 'log-1797490790165', 'Dec 17, 2026 07:59 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed in.', 'auth', '2026-12-17 14:59:50'),
('42', 'log-1797490790414', 'Dec 17, 2026 07:59 AM', 'Dr. Roberto Mendoza (Admin)', 'Payment Gateway Configuration updated (E-Wallet: ENABLED, On-site Payment (Cashier): ENABLED). Campus Cash Policy active.', 'admin', '2026-12-17 14:59:50'),
('44', 'log-1797490790910', 'Dec 17, 2026 07:59 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated Institutional Discount Policy (Faculty: 20%, Student: ₱500.00, Alumni: 10%, Partner: 10%, Senior: 20%, Pwd: 20%). Auto-updated 4 pending reservation(s).', 'admin', '2026-12-17 14:59:50'),
('46', 'log-1797490791138', 'Dec 17, 2026 07:59 AM', 'Dr. Roberto Mendoza (Admin)', 'Maintenance #1 for room RM-101 marked as Resolved.', 'housekeeping', '2026-12-17 14:59:51');

-- ----------------------------------------------------------------------------
-- Table structure for table `discount_settings`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `discount_settings`;
CREATE TABLE `discount_settings` (
  `affiliation_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `discount_type` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'percent',
  `discount_percent` decimal(5,2) NOT NULL DEFAULT '0.00',
  `discount_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`affiliation_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `discount_settings` (6 rows)
INSERT INTO `discount_settings` (`affiliation_key`, `discount_type`, `discount_percent`, `discount_amount`, `description`, `updated_at`) VALUES
('alumni', 'percent', '10.00', '0.00', 'Requires Alumni Association Card', '2026-10-13 13:23:44'),
('faculty', 'percent', '20.00', '0.00', 'Requires valid ISAT U Employee ID', '2026-10-13 13:23:44'),
('partner', 'percent', '10.00', '0.00', 'Official university partner discount', '2026-10-13 13:23:44'),
('pwd', 'percent', '20.00', '0.00', '', '2026-12-17 14:59:50'),
('senior', 'percent', '20.00', '0.00', '', '2026-12-17 14:59:50'),
('student', 'percent', '20.00', '0.00', 'Requires valid Student ID / COR', '2026-12-17 14:59:50');

-- ----------------------------------------------------------------------------
-- Table structure for table `gallery`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `gallery`;
CREATE TABLE `gallery` (
  `id` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'deluxe',
  `category_label` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Deluxe Rooms',
  `src` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `display_order` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_gallery_category` (`category`),
  KEY `idx_gallery_order` (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Table structure for table `inquiries`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `inquiries`;
CREATE TABLE `inquiries` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Unread',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Table structure for table `payment_settings`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `payment_settings`;
CREATE TABLE `payment_settings` (
  `setting_key` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `setting_value` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `label` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '',
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `payment_settings` (7 rows)
INSERT INTO `payment_settings` (`setting_key`, `setting_value`, `label`, `description`, `updated_at`) VALUES
('cash_enabled', '1', 'Cash at Front Desk', 'Required: Cash settlement upon arrival (First Come, First Served)', '2026-12-15 14:42:04'),
('ewallet_enabled', '1', 'E-Wallet Payment', 'Allow customers to pay using an electronic wallet (e.g., GCash / Maya)', '2026-12-15 14:42:04'),
('gcash_enabled', '1', 'GCash Online E-Wallet', 'Allow online reservation deposit payments via GCash E-Wallet', '2026-12-17 14:59:50'),
('online_banking_enabled', '0', 'Online Banking Transfer', 'Allow bank transfers & online banking institutional payment channels', '2026-12-15 14:42:04'),
('onsite_cashier_enabled', '1', 'On-site Payment (Cashier)', 'Allow customers to pay directly at the hotel cashier', '2026-12-15 14:42:04'),
('policy_notice', 'In accordance with current campus policy, online payment is temporarily disabled. Reservations are settled in cash at the Front Desk upon arrival on a First-Come, First-Served basis.', 'Payment Policy Notice', 'Guest-facing advisory banner text', '2026-12-15 14:42:04'),
('reservation_policy_terms', '1. Check-In & Check-Out: Standard check-in is 2:00 PM and check-out is 12:00 NN. Early check-in or late check-out is subject to room availability.\n2. Valid Identification: Guests must upload and present a valid government-issued ID, Student ID, Employee ID, or Senior/PWD ID upon booking and check-in.\n3. Payment Options: Reservations may be settled via E-Wallet (with proof of payment/reference number) or On-site Payment (Cashier) directly at the hotel front desk.\n4. Cancellation & No-Show: Cancellations must be made at least 24 hours prior to check-in. Unclaimed bookings on a First-Come, First-Served basis may be released.\n5. House Rules: Smoking inside rooms is strictly prohibited. Guests are responsible for any damage to hotel property during their stay.', 'Reservation Policy Terms', 'Policies displayed to customers before confirming a booking', '2026-12-15 14:42:04');

-- ----------------------------------------------------------------------------
-- Table structure for table `reservations`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `reservations`;
CREATE TABLE `reservations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int unsigned DEFAULT NULL,
  `ref_code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `guest_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `affiliation` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'external',
  `affiliation_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'External Visitor / Guest',
  `room_id` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL,
  `room_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `check_in` date NOT NULL,
  `check_out` date NOT NULL,
  `guests_count` int NOT NULL DEFAULT '1',
  `kids_count` int NOT NULL DEFAULT '0',
  `extra_persons` int NOT NULL DEFAULT '0',
  `extra_person_rate` decimal(10,2) NOT NULL DEFAULT '300.00',
  `extra_beds` int NOT NULL DEFAULT '0',
  `extra_bed_rate` decimal(10,2) NOT NULL DEFAULT '600.00',
  `extra_charges_total` decimal(10,2) NOT NULL DEFAULT '0.00',
  `extra_details` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `total_nights` int NOT NULL DEFAULT '1',
  `base_rate_per_night` decimal(10,2) NOT NULL DEFAULT '1500.00',
  `discount_percent` decimal(5,2) NOT NULL DEFAULT '0.00',
  `discount_type` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'percent',
  `discount_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `total_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `payment_term` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'full',
  `amount_paid` decimal(10,2) NOT NULL DEFAULT '0.00',
  `balance` decimal(10,2) NOT NULL DEFAULT '0.00',
  `payment_method` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'gcash',
  `gcash_ref` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '-',
  `receipt_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_type` varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_number` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `valid_id_image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_verified` tinyint(1) NOT NULL DEFAULT '0',
  `policy_accepted` tinyint(1) NOT NULL DEFAULT '0',
  `policy_accepted_at` datetime DEFAULT NULL,
  `payment_status` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pending Verification',
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pending',
  `checked_in_at` datetime DEFAULT NULL,
  `checked_out_at` datetime DEFAULT NULL,
  `created_at` date NOT NULL,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_reservations_ref_code` (`ref_code`),
  KEY `idx_reservations_room_id` (`room_id`),
  KEY `idx_reservations_status` (`status`),
  KEY `idx_reservations_email` (`email`),
  KEY `idx_reservations_dates` (`check_in`,`check_out`),
  KEY `idx_reservations_user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `reservations` (6 rows)
INSERT INTO `reservations` (`id`, `user_id`, `ref_code`, `guest_name`, `email`, `phone`, `affiliation`, `affiliation_label`, `room_id`, `room_name`, `check_in`, `check_out`, `guests_count`, `kids_count`, `extra_persons`, `extra_person_rate`, `extra_beds`, `extra_bed_rate`, `extra_charges_total`, `extra_details`, `total_nights`, `base_rate_per_night`, `discount_percent`, `discount_type`, `discount_amount`, `total_amount`, `payment_term`, `amount_paid`, `balance`, `payment_method`, `gcash_ref`, `receipt_image`, `id_type`, `id_number`, `valid_id_image`, `id_verified`, `policy_accepted`, `policy_accepted_at`, `payment_status`, `status`, `checked_in_at`, `checked_out_at`, `created_at`, `updated_at`) VALUES
('1', NULL, 'ISATU-MH-2026-9812', 'Prof. Maria Santos', 'm.santos@isatu.edu.ph', '0917-123-4567', 'faculty', 'ISATU Faculty / Staff', 'rm-101', 'Mini Hotel Deluxe Room 1', '2026-08-25', '2026-08-27', '2', '0', '0', '300.00', '0', '600.00', '0.00', NULL, '2', '1500.00', '20.00', 'percent', '0.00', '2400.00', 'full', '2400.00', '0.00', 'gcash', '9024-8831-2391', NULL, NULL, NULL, NULL, '0', '0', NULL, 'Paid (Verified)', 'Completed', NULL, NULL, '2026-08-20', '2026-10-18 19:39:17'),
('2', NULL, 'ISATU-MH-2026-4410', 'John Michael Dela Cruz', 'j.delacruz@gmail.com', '0928-888-9911', 'external', 'External Visitor / Guest', 'rm-102', 'Mini Hotel Deluxe Room 2', '2026-08-28', '2026-08-30', '2', '0', '0', '300.00', '0', '600.00', '0.00', NULL, '2', '1500.00', '0.00', 'percent', '0.00', '1500.00', 'downpayment', '1500.00', '1500.00', 'gcash', '9182-7734-1102', NULL, NULL, NULL, NULL, '0', '0', NULL, 'Pending Verification', 'Pending', NULL, NULL, '2026-08-21', '2026-10-14 09:10:59'),
('3', NULL, 'ISATU-MH-2026-1025', 'Althea Nicole Gomez', 'a.gomez@students.isatu.edu.ph', '0939-555-1234', 'student', 'ISATU Student', 'rm-103', 'Mini Hotel Deluxe Room 3', '2026-08-26', '2026-08-29', '4', '0', '0', '300.00', '0', '600.00', '0.00', NULL, '3', '2000.00', '20.00', 'percent', '0.00', '3200.00', 'downpayment', '3200.00', '2880.00', 'gcash', '8821-5543-9901', NULL, NULL, NULL, NULL, '0', '0', NULL, 'Downpayment (50%) - Pending Verification', 'Completed', NULL, NULL, '2026-08-22', '2026-10-18 19:39:17'),
('4', NULL, 'ISATU-MH-2026-3817', 'Engr. Juan Dela Cruz', 'j.delacruz@isatu.edu.ph', '0918-999-8888', 'faculty', 'ISATU Faculty / Staff', 'rm-101', 'Mini Hotel Deluxe Room 1', '2026-10-19', '2026-10-21', '2', '0', '0', '300.00', '0', '600.00', '0.00', NULL, '2', '1500.00', '20.00', 'percent', '600.00', '2400.00', 'downpayment', '1200.00', '1200.00', 'gcash', 'GCASH-9988-TEST', 'uploads/receipts/receipt_ISATU-MH-2026-3817_1791945650.png', NULL, NULL, NULL, '0', '0', NULL, 'Downpayment (50%) - Pending Verification', 'Pending', NULL, NULL, '2026-10-14', '2026-12-17 14:59:50'),
('5', NULL, 'ISATU-MH-2026-3034', 'Dr. Maria Clara', 'm.clara@isatu.edu.ph', '0919-777-6655', 'faculty', 'ISATU Faculty / Staff', 'rm-102', 'Mini Hotel Deluxe Room 2', '2026-10-24', '2026-10-26', '1', '0', '0', '300.00', '0', '600.00', '0.00', NULL, '3', '1500.00', '20.00', 'percent', '900.00', '3600.00', 'full', '3600.00', '0.00', 'landbank', 'LBP-REF-554433', 'uploads/receipts/receipt_ISATU-MH-2026-3034_1791945650.png', NULL, NULL, NULL, '0', '0', NULL, 'Full Payment (100%) - Pending Verification', 'Pending', NULL, NULL, '2026-10-14', '2026-12-17 14:59:50'),
('7', NULL, 'ISATU-MH-2026-API445', 'Engr. Carlos Mendoza', 'carlos.mendoza@isatu.edu.ph', '0918-123-4567', 'faculty', 'ISATU Faculty / Staff', 'rm-102', 'Mini Hotel Deluxe Room 2', '2026-10-16', '2026-10-18', '2', '0', '0', '300.00', '0', '600.00', '0.00', NULL, '2', '1500.00', '20.00', 'percent', '600.00', '2400.00', 'downpayment', '1200.00', '1200.00', 'gcash', 'GCASH-123456789', NULL, NULL, NULL, NULL, '0', '0', NULL, 'Downpayment (50%) - Pending Receptionist Approval', 'Pending', NULL, NULL, '2026-10-14', '2026-12-17 14:59:50');

-- ----------------------------------------------------------------------------
-- Table structure for table `room_maintenance`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `room_maintenance`;
CREATE TABLE `room_maintenance` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `room_id` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `issue_type` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Scheduled',
  `reason` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `notes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `status` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Scheduled',
  `reported_by` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Admin',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rm_maint_room` (`room_id`),
  KEY `idx_rm_maint_dates` (`start_date`,`end_date`),
  KEY `idx_rm_maint_status` (`status`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Table structure for table `rooms`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `rooms`;
CREATE TABLE `rooms` (
  `id` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'standard',
  `price_per_night` decimal(10,2) NOT NULL DEFAULT '1500.00',
  `capacity` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '2 Guests',
  `size` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '24 sqm',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'images/standard_room.png',
  `images` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Available',
  `amenities` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rooms_category` (`category`),
  KEY `idx_rooms_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `rooms` (3 rows)
INSERT INTO `rooms` (`id`, `name`, `category`, `price_per_night`, `capacity`, `size`, `image`, `images`, `status`, `amenities`, `description`, `created_at`, `updated_at`) VALUES
('rm-101', 'Mini Hotel Deluxe Room 1', 'deluxe', '1500.00', '2-3 Guests', '28 sqm', 'images/deluxe_room_1.jpg', '[{\"src\":\"images/deluxe_room_1.jpg\",\"title\":\"Mini Hotel Deluxe Room 1 - Bedroom Setup\"},{\"src\":\"images/deluxe_suite.png\",\"title\":\"Mini Hotel Deluxe Room 1 - Private Ensuite Bathroom with Bathtub\"},{\"src\":\"images/standard_room.png\",\"title\":\"Mini Hotel Deluxe Room 1 - In-Room Amenities & Coffee Station\"}]', 'Available', '[\"Air Conditioning\",\"Free Wi-Fi\",\"Private Bathroom with Bathtub\",\"Complete Toiletries\",\"Fresh Towels Set\",\"Complimentary Coffee & Bottled Water\"]', 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a bathtub, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.', '2026-10-14 09:10:59', '2026-10-18 23:38:54'),
('rm-102', 'Mini Hotel Deluxe Room 2', 'deluxe', '1500.00', '2-3 Guests', '28 sqm', 'images/deluxe_room_2.jpg', '[{\"src\":\"images/deluxe_room_2.jpg\",\"title\":\"Mini Hotel Deluxe Room 2 - Bedroom Setup\"},{\"src\":\"images/deluxe_suite.png\",\"title\":\"Mini Hotel Deluxe Room 2 - Private Ensuite Bathroom with Bathtub\"},{\"src\":\"images/standard_room.png\",\"title\":\"Mini Hotel Deluxe Room 2 - In-Room Amenities & Coffee Station\"}]', 'Available', '[\"Air Conditioning\",\"Free Wi-Fi\",\"Private Bathroom with Bathtub\",\"Complete Toiletries\",\"Fresh Towels Set\",\"Complimentary Coffee & Bottled Water\"]', 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a bathtub, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.', '2026-10-14 09:10:59', '2026-10-18 23:38:54'),
('rm-103', 'Mini Hotel Deluxe Room 3', 'deluxe', '2000.00', '3 Guests', '32 sqm', 'images/deluxe_room_3.jpg', '[{\"src\":\"images/deluxe_room_3.jpg\",\"title\":\"Mini Hotel Deluxe Room 3 - 3 Single Beds Setup\"},{\"src\":\"images/deluxe_suite.png\",\"title\":\"Mini Hotel Deluxe Room 3 - Private Ensuite Bathroom with Bathtub\"},{\"src\":\"images/standard_room.png\",\"title\":\"Mini Hotel Deluxe Room 3 - In-Room Amenities & Coffee Station\"}]', 'Available', '[\"3 Single Beds\",\"Air Conditioning\",\"Free Wi-Fi\",\"Private Bathroom with Bathtub\",\"Complete Toiletries\",\"Fresh Towels Set\",\"Complimentary Coffee & Bottled Water\"]', 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features three single beds and a private bathroom with a bathtub, providing convenience and a soothing experience for academic and campus delegates.', '2026-10-14 09:10:59', '2026-10-18 23:38:54');

-- ----------------------------------------------------------------------------
-- Table structure for table `staff`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `staff`;
CREATE TABLE `staff` (
  `id` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Receptionist',
  `shift` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Morning Shift (6AM - 2PM)',
  `status` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `last_active` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Just now',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_staff_email` (`email`),
  KEY `idx_staff_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `staff` (4 rows)
INSERT INTO `staff` (`id`, `name`, `email`, `password`, `role`, `shift`, `status`, `last_active`, `created_at`, `updated_at`) VALUES
('stf-001', 'Dr. Roberto Mendoza', 'r.mendoza@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'General Oversight (8AM - 5PM)', 'Active', 'Just now', '2026-10-13 13:23:44', '2026-10-13 13:23:44'),
('stf-002', 'Maria Joy Ramos', 'mj.ramos@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Receptionist', 'Morning Shift (6AM - 2PM)', 'Active', 'Just now', '2026-10-13 13:23:44', '2026-10-14 07:41:35'),
('stf-003', 'Kevin Patrick Tan', 'k.tan@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Receptionist', 'Afternoon Shift (2PM - 10PM)', 'Active', 'Yesterday', '2026-10-13 13:23:44', '2026-10-13 13:23:44'),
('stf-004', 'Elena Soriano', 'e.soriano@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Night Auditor', 'Graveyard Shift (10PM - 6AM)', 'Active', '2 days ago', '2026-10-13 13:23:44', '2026-10-13 13:23:44');

-- ----------------------------------------------------------------------------
-- Table structure for table `user_otps`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `user_otps`;
CREATE TABLE `user_otps` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `email` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `otp_code` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `purpose` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'signup',
  `expires_at` datetime NOT NULL,
  `is_used` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_otps_email` (`email`),
  KEY `idx_user_otps_code` (`otp_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Table structure for table `users`
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `affiliation` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'external',
  `affiliation_label` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'External Visitor / Guest',
  `id_type` varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_number` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `valid_id_image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_verified` tinyint(1) NOT NULL DEFAULT '0',
  `is_verified` tinyint(1) NOT NULL DEFAULT '0',
  `status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS=1;
COMMIT;
