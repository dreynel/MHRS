<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Native PHP Database Connection (PDO) for MySQL 8.0
 * Target MySQL Engine: C:\Program Files\MySQL\MySQL Server 8.0
 */

function getDatabaseConnection(): PDO {
    static $pdo = null;

    if ($pdo !== null) {
        return $pdo;
    }

    // Support Hostinger / cPanel environment variables, .env file, or local defaults
    $host = getenv('DB_HOST') ?: '127.0.0.1';
    $port = getenv('DB_PORT') ?: '3306';
    $dbname = getenv('DB_DATABASE') ?: (getenv('DB_NAME') ?: 'mhrs_db');
    $username = getenv('DB_USERNAME') ?: (getenv('DB_USER') ?: 'root');
    $password = getenv('DB_PASSWORD') !== false ? getenv('DB_PASSWORD') : (getenv('DB_PASS') !== false ? getenv('DB_PASS') : '007622');
    $charset = 'utf8mb4';

    // Parse .env if available
    $envPath = __DIR__ . '/../.env';
    if (file_exists($envPath)) {
        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            $line = trim($line);
            if (empty($line) || $line[0] === '#') continue;
            if (strpos($line, '=') !== false) {
                list($key, $val) = explode('=', $line, 2);
                $key = trim($key);
                $val = trim($val, " \t\n\r\0\x0B\"'");
                if ($key === 'DB_HOST') $host = $val;
                if ($key === 'DB_PORT') $port = $val;
                if ($key === 'DB_DATABASE' || $key === 'DB_NAME') $dbname = $val;
                if ($key === 'DB_USERNAME' || $key === 'DB_USER') $username = $val;
                if ($key === 'DB_PASSWORD' || $key === 'DB_PASS') $password = $val;
            }
        }
    }

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];

    // Helper closure to initialize/migrate schema if needed
    $ensureSchema = function(PDO $dbInstance) {
        try {
            $check = $dbInstance->query("SHOW TABLES LIKE 'rooms'")->fetch();
            if (!$check) {
                $schemaFile = __DIR__ . '/../database/mhrs_db.sql';
                if (!file_exists($schemaFile)) {
                    $schemaFile = __DIR__ . '/../mhrs_db.sql';
                }
                if (file_exists($schemaFile)) {
                    $sql = file_get_contents($schemaFile);
                    if (!empty($sql)) {
                        // Execute statements one by one to avoid unbuffered multi-query errors across PHP/MySQL versions
                        $lines = preg_split('/\r\n|\r|\n/', $sql);
                        $buffer = '';
                        foreach ($lines as $line) {
                            $trimmed = trim($line);
                            if ($trimmed === '' || strpos($trimmed, '--') === 0) {
                                continue;
                            }
                            $buffer .= $line . "\n";
                            if (substr(rtrim($trimmed), -1) === ';') {
                                $stmtSql = trim($buffer);
                                $buffer = '';
                                if ($stmtSql !== '' && strtoupper($stmtSql) !== 'START TRANSACTION;' && strtoupper($stmtSql) !== 'COMMIT;') {
                                    $dbInstance->exec($stmtSql);
                                }
                            }
                        }
                        if (trim($buffer) !== '') {
                            $dbInstance->exec(trim($buffer));
                        }
                    }
                }
            }
            $checkGallery = $dbInstance->query("SHOW TABLES LIKE 'gallery'")->fetch();
            if (!$checkGallery) {
                $dbInstance->exec("
                    CREATE TABLE IF NOT EXISTS `gallery` (
                      `id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `category` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'deluxe',
                      `category_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Deluxe Rooms',
                      `src` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `title` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `description` text COLLATE utf8mb4_unicode_ci,
                      `display_order` int NOT NULL DEFAULT 0,
                      `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
                      `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                      PRIMARY KEY (`id`),
                      KEY `idx_gallery_category` (`category`),
                      KEY `idx_gallery_order` (`display_order`)
                    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
                ");
            }

            $checkPaymentSettings = $dbInstance->query("SHOW TABLES LIKE 'payment_settings'")->fetch();
            if (!$checkPaymentSettings) {
                $dbInstance->exec("
                    CREATE TABLE IF NOT EXISTS `payment_settings` (
                      `setting_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `setting_value` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
                      `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
                      `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                      PRIMARY KEY (`setting_key`)
                    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
                ");

                $dbInstance->exec("
                    INSERT IGNORE INTO `payment_settings` (`setting_key`, `setting_value`, `label`, `description`) VALUES
                    ('gcash_enabled', '0', 'GCash Online E-Wallet', 'Allow online reservation deposit payments via GCash E-Wallet'),
                    ('online_banking_enabled', '0', 'Online Banking Transfer', 'Allow bank transfers & online banking institutional payment channels'),
                    ('cash_enabled', '1', 'Cash at Front Desk', 'Required: Cash settlement upon arrival (First Come, First Served)'),
                    ('policy_notice', 'In accordance with current campus policy, online payment is temporarily disabled. Reservations are settled in cash at the Front Desk upon arrival on a First-Come, First-Served basis.', 'Payment Policy Notice', 'Guest-facing advisory banner text');
                ");
            }

            $checkUsers = $dbInstance->query("SHOW TABLES LIKE 'users'")->fetch();
            if (!$checkUsers) {
                $dbInstance->exec("
                    CREATE TABLE IF NOT EXISTS `users` (
                      `id` int unsigned NOT NULL AUTO_INCREMENT,
                      `name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `phone` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `affiliation` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'external',
                      `affiliation_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'External Visitor / Guest',
                      `is_verified` tinyint(1) NOT NULL DEFAULT 0,
                      `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
                      `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
                      `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                      PRIMARY KEY (`id`),
                      UNIQUE KEY `uk_users_email` (`email`)
                    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
                ");
            }

            $checkOtps = $dbInstance->query("SHOW TABLES LIKE 'user_otps'")->fetch();
            if (!$checkOtps) {
                $dbInstance->exec("
                    CREATE TABLE IF NOT EXISTS `user_otps` (
                      `id` int unsigned NOT NULL AUTO_INCREMENT,
                      `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `otp_code` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
                      `purpose` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'signup',
                      `expires_at` datetime NOT NULL,
                      `is_used` tinyint(1) NOT NULL DEFAULT 0,
                      `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
                      PRIMARY KEY (`id`),
                      KEY `idx_user_otps_email` (`email`),
                      KEY `idx_user_otps_code` (`otp_code`)
                    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
                ");
            }

            try {
                $colCheck = $dbInstance->query("SHOW COLUMNS FROM `reservations` LIKE 'user_id'")->fetch();
                if (!$colCheck) {
                    $dbInstance->exec("ALTER TABLE `reservations` ADD COLUMN `user_id` int unsigned NULL DEFAULT NULL AFTER `id`, ADD KEY `idx_reservations_user_id` (`user_id`)");
                }
            } catch (Throwable $ignore) {}

            // Phase 1 Auto-Migrations: Payment Settings (TEXT value + Reservation Policy + E-Wallet/Cashier)
            try {
                $dbInstance->exec("ALTER TABLE `payment_settings` MODIFY COLUMN `setting_value` TEXT COLLATE utf8mb4_unicode_ci NOT NULL");
                $defaultPolicy = "1. Check-In & Check-Out: Standard check-in is 2:00 PM and check-out is 12:00 NN. Early check-in or late check-out is subject to room availability.\n2. Valid Identification: Guests must upload and present a valid government-issued ID, Student ID, Employee ID, or Senior/PWD ID upon booking and check-in.\n3. Payment Options: Reservations may be settled via E-Wallet (with proof of payment/reference number) or On-site Payment (Cashier) directly at the hotel front desk.\n4. Cancellation & No-Show: Cancellations must be made at least 24 hours prior to check-in. Unclaimed bookings on a First-Come, First-Served basis may be released.\n5. House Rules: Smoking inside rooms is strictly prohibited. Guests are responsible for any damage to hotel property during their stay.";
                $seedPs = $dbInstance->prepare("INSERT IGNORE INTO `payment_settings` (`setting_key`, `setting_value`, `label`, `description`) VALUES (?, ?, ?, ?)");
                $seedPs->execute(['ewallet_enabled', '1', 'E-Wallet Payment', 'Allow customers to pay using an electronic wallet (e.g., GCash / Maya)']);
                $seedPs->execute(['onsite_cashier_enabled', '1', 'On-site Payment (Cashier)', 'Allow customers to pay directly at the hotel cashier']);
                $seedPs->execute(['reservation_policy_terms', $defaultPolicy, 'Reservation Policy Terms', 'Policies displayed to customers before confirming a booking']);
            } catch (Throwable $ignore) {}

            // Phase 1 Auto-Migrations: Discount Settings (percent or fixed amount)
            try {
                if (!$dbInstance->query("SHOW COLUMNS FROM `discount_settings` LIKE 'discount_type'")->fetch()) {
                    $dbInstance->exec("ALTER TABLE `discount_settings` ADD COLUMN `discount_type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'percent' AFTER `affiliation_key`");
                }
                if (!$dbInstance->query("SHOW COLUMNS FROM `discount_settings` LIKE 'discount_amount'")->fetch()) {
                    $dbInstance->exec("ALTER TABLE `discount_settings` ADD COLUMN `discount_amount` decimal(10,2) NOT NULL DEFAULT '0.00' AFTER `discount_percent`");
                }
            } catch (Throwable $ignore) {}

            // Phase 1 Auto-Migrations: Customer Identification on users & reservations + Policy acceptance
            try {
                $userCols = [
                    'id_type'        => "ALTER TABLE `users` ADD COLUMN `id_type` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `affiliation_label`",
                    'id_number'      => "ALTER TABLE `users` ADD COLUMN `id_number` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `id_type`",
                    'valid_id_image' => "ALTER TABLE `users` ADD COLUMN `valid_id_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `id_number`",
                    'id_verified'    => "ALTER TABLE `users` ADD COLUMN `id_verified` tinyint(1) NOT NULL DEFAULT 0 AFTER `valid_id_image`"
                ];
                foreach ($userCols as $col => $ddl) {
                    if (!$dbInstance->query("SHOW COLUMNS FROM `users` LIKE '{$col}'")->fetch()) {
                        $dbInstance->exec($ddl);
                    }
                }
            } catch (Throwable $ignore) {}

            try {
                $resCols = [
                    'kids_count'          => "ALTER TABLE `reservations` ADD COLUMN `kids_count` int NOT NULL DEFAULT 0 AFTER `guests_count`",
                    'extra_persons'       => "ALTER TABLE `reservations` ADD COLUMN `extra_persons` int NOT NULL DEFAULT 0 AFTER `kids_count`",
                    'extra_person_rate'   => "ALTER TABLE `reservations` ADD COLUMN `extra_person_rate` decimal(10,2) NOT NULL DEFAULT '300.00' AFTER `extra_persons`",
                    'extra_beds'          => "ALTER TABLE `reservations` ADD COLUMN `extra_beds` int NOT NULL DEFAULT 0 AFTER `extra_person_rate`",
                    'extra_bed_rate'      => "ALTER TABLE `reservations` ADD COLUMN `extra_bed_rate` decimal(10,2) NOT NULL DEFAULT '600.00' AFTER `extra_beds`",
                    'extra_charges_total' => "ALTER TABLE `reservations` ADD COLUMN `extra_charges_total` decimal(10,2) NOT NULL DEFAULT '0.00' AFTER `extra_bed_rate`",
                    'extra_details'       => "ALTER TABLE `reservations` ADD COLUMN `extra_details` text COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `extra_charges_total`",
                    'discount_type'       => "ALTER TABLE `reservations` ADD COLUMN `discount_type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'percent' AFTER `discount_percent`",
                    'discount_amount'     => "ALTER TABLE `reservations` ADD COLUMN `discount_amount` decimal(10,2) NOT NULL DEFAULT '0.00' AFTER `discount_type`",
                    'id_type'             => "ALTER TABLE `reservations` ADD COLUMN `id_type` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `receipt_image`",
                    'id_number'           => "ALTER TABLE `reservations` ADD COLUMN `id_number` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `id_type`",
                    'valid_id_image'      => "ALTER TABLE `reservations` ADD COLUMN `valid_id_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `id_number`",
                    'id_verified'         => "ALTER TABLE `reservations` ADD COLUMN `id_verified` tinyint(1) NOT NULL DEFAULT 0 AFTER `valid_id_image`",
                    'policy_accepted'     => "ALTER TABLE `reservations` ADD COLUMN `policy_accepted` tinyint(1) NOT NULL DEFAULT 0 AFTER `id_verified`",
                    'policy_accepted_at'  => "ALTER TABLE `reservations` ADD COLUMN `policy_accepted_at` datetime DEFAULT NULL AFTER `policy_accepted`",
                    'checked_in_at'       => "ALTER TABLE `reservations` ADD COLUMN `checked_in_at` datetime DEFAULT NULL AFTER `status`",
                    'checked_out_at'      => "ALTER TABLE `reservations` ADD COLUMN `checked_out_at` datetime DEFAULT NULL AFTER `checked_in_at`"
                ];
                foreach ($resCols as $col => $ddl) {
                    if (!$dbInstance->query("SHOW COLUMNS FROM `reservations` LIKE '{$col}'")->fetch()) {
                        $dbInstance->exec($ddl);
                    }
                }
            } catch (Throwable $ignore) {}

            // Phase 1 Auto-Migrations: Room Maintenance Schedule Table
            try {
                $checkMaint = $dbInstance->query("SHOW TABLES LIKE 'room_maintenance'")->fetch();
                if (!$checkMaint) {
                    $dbInstance->exec("
                        CREATE TABLE IF NOT EXISTS `room_maintenance` (
                          `id` int unsigned NOT NULL AUTO_INCREMENT,
                          `room_id` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL,
                          `start_date` date NOT NULL,
                          `end_date` date NOT NULL,
                          `issue_type` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Scheduled',
                          `reason` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
                          `notes` text COLLATE utf8mb4_unicode_ci,
                          `status` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Scheduled',
                          `reported_by` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Admin',
                          `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
                          `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                          PRIMARY KEY (`id`),
                          KEY `idx_rm_maint_room` (`room_id`),
                          KEY `idx_rm_maint_dates` (`start_date`, `end_date`),
                          KEY `idx_rm_maint_status` (`status`)
                        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
                    ");
                }
            } catch (Throwable $ignore) {}
        } catch (Throwable $t) {
            // Continue silently
        }
    };

    // Attempt 1: Direct connection with configured credentials
    try {
        $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset={$charset}";
        $pdo = new PDO($dsn, $username, $password, $options);
        $ensureSchema($pdo);
        return $pdo;
    } catch (PDOException $e1) {
        // Attempt 2: Try empty password fallback (common in local XAMPP root without password)
        try {
            $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset={$charset}";
            $pdo = new PDO($dsn, $username, '', $options);
            $ensureSchema($pdo);
            return $pdo;
        } catch (PDOException $e2) {
            // Attempt 3: If running on local server with root privilege, try auto-creating database
            try {
                $rootPass = (!empty($password)) ? $password : '';
                $serverDsn = "mysql:host={$host};port={$port};charset={$charset}";
                try {
                    $serverPdo = new PDO($serverDsn, $username, $rootPass, $options);
                } catch (PDOException $ep) {
                    $serverPdo = new PDO($serverDsn, $username, '', $options);
                    $rootPass = '';
                }

                $serverPdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbname}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");

                $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset={$charset}";
                $pdo = new PDO($dsn, $username, $rootPass, $options);
                $ensureSchema($pdo);
                return $pdo;
            } catch (Throwable $e3) {
                http_response_code(500);
                header('Content-Type: application/json; charset=utf-8');
                echo json_encode([
                    'success' => false,
                    'error' => "Database connection failed for database '{$dbname}' on host '{$host}'. Please verify your credentials in .env or config/db.php. Details: " . $e1->getMessage()
                ]);
                exit;
            }
        }
    }
}

