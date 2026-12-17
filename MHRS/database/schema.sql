-- =============================================================================
-- ISAT U Dumangas Campus Mini Hotel Reservation System (MHRS)
-- MySQL 8.0 Complete Database Dump & Schema Definition
-- Generated: 2026-10-14 16:06:41
-- Target Engine: MySQL 8.0 (InnoDB, utf8mb4)
-- =============================================================================

SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
SET time_zone = '+00:00';

CREATE DATABASE IF NOT EXISTS `mhrs_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `mhrs_db`;

-- -----------------------------------------------------------------------------
-- Table structure for table `rooms`
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `rooms`;
CREATE TABLE `rooms` (
  `id` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'standard',
  `price_per_night` decimal(10,2) NOT NULL DEFAULT '1500.00',
  `capacity` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '2 Guests',
  `size` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '24 sqm',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'images/standard_room.png',
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Available',
  `amenities` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `has_bathtub` tinyint(1) NOT NULL DEFAULT 0,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rooms_category` (`category`),
  KEY `idx_rooms_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `rooms`
LOCK TABLES `rooms` WRITE;
INSERT INTO `rooms` VALUES 
('rm-101', 'Mini Hotel Deluxe Room 1', 'deluxe', 1500.00, '2-3 Guests', '28 sqm', 'images/deluxe_room_1.jpg', 'Available', '[\"Air Conditioning\",\"Free Wi-Fi\",\"Private Shower\",\"Complete Toiletries\",\"Fresh Towels Set\",\"Complimentary Coffee & Bottled Water\"]', 0, 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a hot and cold shower, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.', '2026-10-14 09:10:59', '2026-10-14 09:10:59'),
('rm-102', 'Mini Hotel Deluxe Room 2', 'deluxe', 1500.00, '2-3 Guests', '28 sqm', 'images/deluxe_room_2.jpg', 'Available', '[\"Air Conditioning\",\"Free Wi-Fi\",\"Private Shower\",\"Complete Toiletries\",\"Fresh Towels Set\",\"Complimentary Coffee & Bottled Water\"]', 0, 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a hot and cold shower, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.', '2026-10-14 09:10:59', '2026-10-14 09:10:59'),
('rm-103', 'Mini Hotel Deluxe Room 3', 'deluxe', 2000.00, '3 Guests', '32 sqm', 'images/deluxe_room_3.jpg', 'Available', '[\"3 Single Beds\",\"Air Conditioning\",\"Free Wi-Fi\",\"Complete Toiletries\",\"Fresh Towels Set\",\"Complimentary Coffee & Bottled Water\"]', 1, 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features three single beds and a private bathroom with a bathtub, providing convenience and a soothing experience for academic and campus delegates.', '2026-10-14 09:10:59', '2026-10-14 09:10:59');
UNLOCK TABLES;

-- -----------------------------------------------------------------------------
-- Table structure for table `reservations`
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `reservations`;
CREATE TABLE `reservations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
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
  `total_nights` int NOT NULL DEFAULT '1',
  `base_rate_per_night` decimal(10,2) NOT NULL DEFAULT '1500.00',
  `discount_percent` decimal(5,2) NOT NULL DEFAULT '0.00',
  `total_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `payment_term` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'full',
  `amount_paid` decimal(10,2) NOT NULL DEFAULT '0.00',
  `balance` decimal(10,2) NOT NULL DEFAULT '0.00',
  `payment_method` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'gcash',
  `gcash_ref` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '-',
  `receipt_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payment_status` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pending Verification',
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pending',
  `created_at` date NOT NULL,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_reservations_ref_code` (`ref_code`),
  KEY `idx_reservations_room_id` (`room_id`),
  KEY `idx_reservations_status` (`status`),
  KEY `idx_reservations_email` (`email`),
  KEY `idx_reservations_dates` (`check_in`,`check_out`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `reservations`
LOCK TABLES `reservations` WRITE;
INSERT INTO `reservations` VALUES 
(1, 'ISATU-MH-2026-9812', 'Prof. Maria Santos', 'm.santos@isatu.edu.ph', '0917-123-4567', 'faculty', 'ISATU Faculty / Staff', 'rm-101', 'Mini Hotel Deluxe Room 1', '2026-08-25', '2026-08-27', 2, 2, 1500.00, 20.00, 2400.00, 'full', 2400.00, '0.00', 'gcash', '9024-8831-2391', NULL, 'Paid (Verified)', 'Checked-in', '2026-08-20', '2026-10-14 09:10:59'),
(2, 'ISATU-MH-2026-4410', 'John Michael Dela Cruz', 'j.delacruz@gmail.com', '0928-888-9911', 'external', 'External Visitor / Guest', 'rm-102', 'Mini Hotel Deluxe Room 2', '2026-08-28', '2026-08-30', 2, 2, 1500.00, '0.00', 1500.00, 'downpayment', 1500.00, 1500.00, 'gcash', '9182-7734-1102', NULL, 'Pending Verification', 'Pending', '2026-08-21', '2026-10-14 09:10:59'),
(3, 'ISATU-MH-2026-1025', 'Althea Nicole Gomez', 'a.gomez@students.isatu.edu.ph', '0939-555-1234', 'student', 'ISATU Student', 'rm-103', 'Mini Hotel Deluxe Room 3', '2026-08-26', '2026-08-29', 4, 3, 2000.00, 20.00, 3200.00, 'downpayment', 3200.00, 2880.00, 'gcash', '8821-5543-9901', NULL, 'Downpayment (50%) - Pending Verification', 'Confirmed', '2026-08-22', '2026-10-14 09:10:59'),
(4, 'ISATU-MH-2026-3817', 'Engr. Juan Dela Cruz', 'j.delacruz@isatu.edu.ph', '0918-999-8888', 'faculty', 'ISATU Faculty / Staff', 'rm-101', 'Mini Hotel Deluxe Room 1', '2026-10-19', '2026-10-21', 2, 2, 1500.00, 20.00, 2400.00, 'downpayment', 1200.00, 1200.00, 'gcash', 'GCASH-9988-TEST', 'uploads/receipts/receipt_ISATU-MH-2026-3817_1791945650.png', 'Downpayment (50%) - Pending Verification', 'Pending', '2026-10-14', '2026-10-14 10:40:50'),
(5, 'ISATU-MH-2026-3034', 'Dr. Maria Clara', 'm.clara@isatu.edu.ph', '0919-777-6655', 'faculty', 'ISATU Faculty / Staff', 'rm-102', 'Mini Hotel Deluxe Room 2', '2026-10-24', '2026-10-26', 1, 3, 1500.00, 20.00, 3600.00, 'full', 3600.00, '0.00', 'gcash', 'GCASH-SBX-554433', 'uploads/receipts/receipt_ISATU-MH-2026-3034_1791945650.png', 'Full Payment (100%) - Pending Verification', 'Pending', '2026-10-14', '2026-10-14 10:40:50'),
(7, 'ISATU-MH-2026-API445', 'Engr. Carlos Mendoza', 'carlos.mendoza@isatu.edu.ph', '0918-123-4567', 'faculty', 'ISATU Faculty / Staff', 'rm-102', 'Mini Hotel Deluxe Room 2', '2026-10-16', '2026-10-18', 2, 2, 1500.00, 20.00, 2400.00, 'downpayment', 1200.00, 1200.00, 'gcash', 'GCASH-123456789', NULL, 'Downpayment (50%) - Pending Receptionist Approval', 'Pending', '2026-10-14', '2026-10-14 15:56:34');
UNLOCK TABLES;

-- -----------------------------------------------------------------------------
-- Table structure for table `staff`
-- -----------------------------------------------------------------------------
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

-- Dumping data for table `staff`
LOCK TABLES `staff` WRITE;
INSERT INTO `staff` VALUES 
('stf-001', 'Dr. Roberto Mendoza', 'r.mendoza@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'General Oversight (8AM - 5PM)', 'Active', 'Just now', '2026-10-13 13:23:44', '2026-10-13 13:23:44'),
('stf-002', 'Maria Joy Ramos', 'mj.ramos@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Receptionist', 'Morning Shift (6AM - 2PM)', 'Active', 'Just now', '2026-10-13 13:23:44', '2026-10-14 07:41:35'),
('stf-003', 'Kevin Patrick Tan', 'k.tan@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Receptionist', 'Afternoon Shift (2PM - 10PM)', 'Active', 'Yesterday', '2026-10-13 13:23:44', '2026-10-13 13:23:44'),
('stf-004', 'Elena Soriano', 'e.soriano@isatu.edu.ph', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Night Auditor', 'Graveyard Shift (10PM - 6AM)', 'Active', '2 days ago', '2026-10-13 13:23:44', '2026-10-13 13:23:44');
UNLOCK TABLES;

-- -----------------------------------------------------------------------------
-- Table structure for table `discount_settings`
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `discount_settings`;
CREATE TABLE `discount_settings` (
  `affiliation_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `discount_percent` decimal(5,2) NOT NULL DEFAULT '0.00',
  `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`affiliation_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `discount_settings`
LOCK TABLES `discount_settings` WRITE;
INSERT INTO `discount_settings` VALUES 
('alumni', 10.00, 'Requires Alumni Association Card', '2026-10-13 13:23:44'),
('faculty', 20.00, 'Requires valid ISAT U Employee ID', '2026-10-13 13:23:44'),
('partner', 10.00, 'Official university partner discount', '2026-10-13 13:23:44'),
('pwd', 20.00, 'Requires valid Person with Disability (PWD) ID', '2026-10-24 12:00:00'),
('senior', 20.00, 'Requires valid Senior Citizen ID / OSCA Card', '2026-10-24 12:00:00'),
('student', 20.00, 'Requires valid Student ID / COR', '2026-10-13 13:23:44');
UNLOCK TABLES;

-- -----------------------------------------------------------------------------
-- Table structure for table `audit_logs`
-- -----------------------------------------------------------------------------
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
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `audit_logs`
LOCK TABLES `audit_logs` WRITE;
INSERT INTO `audit_logs` VALUES 
(1, 'log-1', '2026-08-25 08:00 AM', 'Maria Joy Ramos (Front Desk)', 'Desk Shift Initialized (Morning Shift 6AM - 2PM)', 'shift', '2026-10-13 13:23:44'),
(2, 'log-2', '2026-08-25 08:45 AM', 'Maria Joy Ramos (Front Desk)', 'Processed Check-in for Prof. Maria Santos (Ref: ISATU-MH-2026-9812). Room rm-201 marked Occupied.', 'checkin', '2026-10-13 13:23:44'),
(3, 'log-3', '2026-08-25 09:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Audited Institutional Rate Matrix: Faculty discount set to 20%, Student set to 20%.', 'admin', '2026-10-13 13:23:44'),
(4, 'log-1791934251223', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 07:30:51'),
(5, 'log-1791934251280', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 07:30:51'),
(6, 'log-1791934251335', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 07:30:51'),
(7, 'log-1791934251365', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 07:30:51'),
(8, 'log-1791934251407', 'Oct 14, 2026 01:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 07:30:51'),
(9, 'log-1791934268136', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 07:31:08'),
(10, 'log-1791934268170', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 07:31:08'),
(11, 'log-1791934268188', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 07:31:08'),
(12, 'log-1791934268209', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 07:31:08'),
(13, 'log-1791934268259', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 07:31:08'),
(14, 'log-1791934308728', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 07:31:48'),
(15, 'log-1791934308743', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 07:31:48'),
(16, 'log-1791934308777', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 07:31:48'),
(17, 'log-1791934308825', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 07:31:48'),
(18, 'log-1791934308866', 'Oct 14, 2026 01:31 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 07:31:48'),
(19, 'log-1791934895187', 'Oct 14, 2026 01:41 AM', 'Maria Joy Ramos (Receptionist)', 'Staff member Maria Joy Ramos (Receptionist) authenticated into Front Desk Receptionist Portal.', 'auth', '2026-10-14 07:41:35'),
(20, 'log-1791934895287', 'Oct 14, 2026 01:41 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 07:41:35'),
(21, 'log-1791934895323', 'Oct 14, 2026 01:41 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed out.', 'auth', '2026-10-14 07:41:35'),
(22, 'log-1791934942381', 'Oct 14, 2026 01:42 AM', 'Maria Joy Ramos (Receptionist)', 'Staff member Maria Joy Ramos (Receptionist) authenticated into Front Desk Receptionist Portal.', 'auth', '2026-10-14 07:42:22'),
(23, 'log-1791934942516', 'Oct 14, 2026 01:42 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 07:42:22'),
(24, 'log-1791934942561', 'Oct 14, 2026 01:42 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed out.', 'auth', '2026-10-14 07:42:22'),
(25, 'log-1791939171886', 'Oct 14, 2026 08:52 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 08:52:51'),
(26, 'log-1791940425494', 'Oct 14, 2026 03:13 AM', 'Maria Joy Ramos (Receptionist)', 'Staff member Maria Joy Ramos (Receptionist) authenticated into Front Desk Receptionist Portal.', 'auth', '2026-10-14 09:13:45'),
(27, 'log-1791940425598', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) authenticated into Executive Administration Portal.', 'auth', '2026-10-14 09:13:45'),
(28, 'log-1791940425643', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Staff member Dr. Roberto Mendoza (Admin) signed out.', 'auth', '2026-10-14 09:13:45'),
(29, 'log-1791940434902', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin registered new accommodation unit: ISATU Presidential Guest Wing 999 (RM-999) - ₱3,800.00/night [Status: Available]', 'admin', '2026-10-14 09:13:54'),
(30, 'log-1791940434921', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin updated accommodation unit: ISATU Presidential Guest Wing 999 (Renovated) (RM-999) - ₱4,200.00/night [Status: Available]', 'admin', '2026-10-14 09:13:54'),
(31, 'log-1791940434957', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Operational status for ISATU Presidential Guest Wing 999 (Renovated) (RM-999) updated to: Turnover', 'housekeeping', '2026-10-14 09:13:54'),
(32, 'log-1791940435000', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin toggled maintenance on ISATU Presidential Guest Wing 999 (Renovated) (RM-999) to: Maintenance', 'housekeeping', '2026-10-14 09:13:55'),
(33, 'log-1791940435033', 'Oct 14, 2026 03:13 AM', 'Dr. Roberto Mendoza (Admin)', 'Admin removed accommodation unit ISATU Presidential Guest Wing 999 (Renovated) (RM-999) from room inventory.', 'admin', '2026-10-14 09:13:55'),
(34, 'log-1791945650249', 'Oct 14, 2026 04:40 AM', 'Guest Web Portal', 'Guest Engr. Juan Dela Cruz created reservation ISATU-MH-2026-3817 for Mini Hotel Deluxe Room 1 (Downpayment (50%), Deposited ₱1,200)', 'guest', '2026-10-14 10:40:50'),
(35, 'log-1791945650345', 'Oct 14, 2026 04:40 AM', 'Guest Web Portal', 'Guest Dr. Maria Clara created reservation ISATU-MH-2026-3034 for Mini Hotel Deluxe Room 2 (Full Payment (100%), Deposited ₱3,600)', 'guest', '2026-10-14 10:40:50'),
(36, 'log-1791964594794', 'Oct 14, 2026 03:56 PM', 'Guest Web Portal', 'Guest Engr. Carlos Mendoza created reservation ISATU-MH-2026-API445 for Mini Hotel Deluxe Room 2 (Downpayment (50%), Deposited ₱1,200)', 'guest', '2026-10-14 15:56:34');
UNLOCK TABLES;

-- -----------------------------------------------------------------------------
-- Table structure for table `inquiries`
-- -----------------------------------------------------------------------------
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

SET FOREIGN_KEY_CHECKS = 1;
-- ============================ END OF DUMP ====================================
