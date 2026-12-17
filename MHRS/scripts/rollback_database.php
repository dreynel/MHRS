<?php
/**
 * Database Rollback & Restoration Script for ISAT U MHRS
 * Restores: rooms (with images & details), staff (users), discount_settings, inquiries, audit_logs.
 * Leaves: reservations empty (NO bookings).
 */

require_once __DIR__ . '/../config/db.php';

try {
    $pdo = getDatabaseConnection();
    echo "Connected to database.\n";

    $pdo->exec("SET FOREIGN_KEY_CHECKS=0;");

    // 1. Audit Logs
    echo "Recreating audit_logs...\n";
    $pdo->exec("DROP TABLE IF EXISTS `audit_logs`");
    $pdo->exec("CREATE TABLE `audit_logs` (
      `id` int unsigned NOT NULL AUTO_INCREMENT,
      `log_code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
      `timestamp_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
      `user_label` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
      `action` text COLLATE utf8mb4_unicode_ci NOT NULL,
      `type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'info',
      `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (`id`),
      KEY `idx_audit_created` (`created_at`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    $pdo->exec("INSERT INTO `audit_logs` (`id`, `log_code`, `timestamp_label`, `user_label`, `action`, `type`, `created_at`) VALUES
    (1, 'log-1', '2026-08-25 08:00 AM', 'Maria Joy Ramos (Front Desk)', 'Desk Shift Initialized (Morning Shift 6AM - 2PM)', 'shift', '2026-10-13 13:23:44'),
    (2, 'log-2', '2026-08-25 09:30 AM', 'Dr. Roberto Mendoza (Admin)', 'Audited Institutional Rate Matrix: Faculty discount set to 20%, Student set to 20%.', 'admin', '2026-10-13 13:23:44');");

    // 2. Discount Settings
    echo "Recreating discount_settings...\n";
    $pdo->exec("DROP TABLE IF EXISTS `discount_settings`");
    $pdo->exec("CREATE TABLE `discount_settings` (
      `affiliation_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
      `discount_percent` decimal(5,2) NOT NULL DEFAULT '0.00',
      `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
      `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (`affiliation_key`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    $pdo->exec("INSERT INTO `discount_settings` (`affiliation_key`, `discount_percent`, `description`, `updated_at`) VALUES
    ('alumni', 10.00, 'Requires Alumni Association Card', NOW()),
    ('faculty', 20.00, 'Requires valid ISAT U Employee ID', NOW()),
    ('partner', 10.00, 'Official university partner discount', NOW()),
    ('student', 20.00, 'Requires valid Student ID / COR', NOW());");

    // 3. Inquiries
    echo "Recreating inquiries...\n";
    $pdo->exec("DROP TABLE IF EXISTS `inquiries`");
    $pdo->exec("CREATE TABLE `inquiries` (
      `id` int unsigned NOT NULL AUTO_INCREMENT,
      `full_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
      `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
      `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
      `status` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Unread',
      `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (`id`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // 4. Reservations (EXCEPT BOOKINGS - NO ROWS INSERTED)
    echo "Recreating reservations (clean, 0 bookings)...\n";
    $pdo->exec("DROP TABLE IF EXISTS `reservations`");
    $pdo->exec("CREATE TABLE `reservations` (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // 5. Rooms (WITH ROOMS, IMAGES, GALLERY, AMENITIES, PRICES)
    echo "Recreating rooms with images and amenities...\n";
    $pdo->exec("DROP TABLE IF EXISTS `rooms`");
    $pdo->exec("CREATE TABLE `rooms` (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    $stmtRoom = $pdo->prepare("INSERT INTO `rooms` (`id`, `name`, `category`, `price_per_night`, `capacity`, `size`, `image`, `images`, `status`, `amenities`, `description`, `created_at`, `updated_at`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())");

    $stmtRoom->execute([
        'rm-101',
        'Mini Hotel Deluxe Room 1',
        'deluxe',
        1500.00,
        '2-3 Guests',
        '28 sqm',
        'images/deluxe_room_1.jpg',
        json_encode([
            ['src' => 'images/deluxe_room_1.jpg', 'title' => 'Mini Hotel Deluxe Room 1 - Bedroom Setup'],
            ['src' => 'images/deluxe_suite.png', 'title' => 'Mini Hotel Deluxe Room 1 - Private Ensuite Bathroom with Bathtub'],
            ['src' => 'images/standard_room.png', 'title' => 'Mini Hotel Deluxe Room 1 - In-Room Amenities & Coffee Station']
        ]),
        'Available',
        json_encode([
            'Air Conditioning',
            'Free Wi-Fi',
            'Private Bathroom with Bathtub',
            'Complete Toiletries',
            'Fresh Towels Set',
            'Complimentary Coffee & Bottled Water'
        ]),
        'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a bathtub, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.'
    ]);

    $stmtRoom->execute([
        'rm-102',
        'Mini Hotel Deluxe Room 2',
        'deluxe',
        1500.00,
        '2-3 Guests',
        '28 sqm',
        'images/deluxe_room_2.jpg',
        json_encode([
            ['src' => 'images/deluxe_room_2.jpg', 'title' => 'Mini Hotel Deluxe Room 2 - Bedroom Setup'],
            ['src' => 'images/deluxe_suite.png', 'title' => 'Mini Hotel Deluxe Room 2 - Private Ensuite Bathroom with Bathtub'],
            ['src' => 'images/standard_room.png', 'title' => 'Mini Hotel Deluxe Room 2 - In-Room Amenities & Coffee Station']
        ]),
        'Available',
        json_encode([
            'Air Conditioning',
            'Free Wi-Fi',
            'Private Bathroom with Bathtub',
            'Complete Toiletries',
            'Fresh Towels Set',
            'Complimentary Coffee & Bottled Water'
        ]),
        'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a bathtub, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.'
    ]);

    $stmtRoom->execute([
        'rm-103',
        'Mini Hotel Deluxe Room 3',
        'deluxe',
        2000.00,
        '3 Guests',
        '32 sqm',
        'images/deluxe_room_3.jpg',
        json_encode([
            ['src' => 'images/deluxe_room_3.jpg', 'title' => 'Mini Hotel Deluxe Room 3 - 3 Single Beds Setup'],
            ['src' => 'images/deluxe_suite.png', 'title' => 'Mini Hotel Deluxe Room 3 - Private Ensuite Bathroom with Bathtub'],
            ['src' => 'images/standard_room.png', 'title' => 'Mini Hotel Deluxe Room 3 - In-Room Amenities & Coffee Station']
        ]),
        'Available',
        json_encode([
            '3 Single Beds',
            'Air Conditioning',
            'Free Wi-Fi',
            'Private Bathroom with Bathtub',
            'Complete Toiletries',
            'Fresh Towels Set',
            'Complimentary Coffee & Bottled Water'
        ]),
        'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features three single beds and a private bathroom with a bathtub, providing convenience and a soothing experience for academic and campus delegates.'
    ]);

    // 6. Staff / Users
    echo "Recreating staff / user accounts...\n";
    $pdo->exec("DROP TABLE IF EXISTS `staff`");
    $pdo->exec("CREATE TABLE `staff` (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    $stmtStaff = $pdo->prepare("INSERT INTO `staff` (`id`, `name`, `email`, `password`, `role`, `shift`, `status`, `last_active`, `created_at`, `updated_at`) VALUES (?, ?, ?, ?, ?, ?, ?, 'Just now', NOW(), NOW())");

    // Standard hash for 'password123': password_hash('password123', PASSWORD_BCRYPT)
    $pwHash = password_hash('password123', PASSWORD_BCRYPT);

    $stmtStaff->execute(['stf-001', 'Dr. Roberto Mendoza', 'r.mendoza@isatu.edu.ph', $pwHash, 'Admin', 'General Oversight (8AM - 5PM)', 'Active']);
    $stmtStaff->execute(['stf-002', 'Maria Joy Ramos', 'mj.ramos@isatu.edu.ph', $pwHash, 'Receptionist', 'Morning Shift (6AM - 2PM)', 'Active']);
    $stmtStaff->execute(['stf-003', 'Kevin Patrick Tan', 'k.tan@isatu.edu.ph', $pwHash, 'Receptionist', 'Afternoon Shift (2PM - 10PM)', 'Active']);
    $stmtStaff->execute(['stf-004', 'Elena Soriano', 'e.soriano@isatu.edu.ph', $pwHash, 'Night Auditor', 'Graveyard Shift (10PM - 6AM)', 'Active']);

    $pdo->exec("SET FOREIGN_KEY_CHECKS=1;");

    echo "\n=== ROLLBACK / RESTORATION COMPLETE ===\n";

    // Summary count
    foreach (['rooms', 'staff', 'discount_settings', 'inquiries', 'audit_logs', 'reservations'] as $tbl) {
        $cnt = $pdo->query("SELECT COUNT(*) FROM `$tbl`")->fetchColumn();
        echo "Table `$tbl`: $cnt row(s)\n";
    }

} catch (Exception $e) {
    echo "ERROR during rollback: " . $e->getMessage() . "\n";
}
