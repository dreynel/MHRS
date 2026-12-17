<?php
/**
 * Migration Script: Create Gallery Table and Seed Initial Photos
 */
require_once __DIR__ . '/../config/db.php';

try {
    $pdo = getDatabaseConnection();

    $createSql = "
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
    ";

    $pdo->exec($createSql);
    echo "Gallery table created or verified.\n";

    // Check row count
    $count = (int)$pdo->query("SELECT COUNT(*) FROM gallery")->fetchColumn();
    if ($count === 0) {
        $insertSql = "
        INSERT INTO `gallery` (`id`, `category`, `category_label`, `src`, `title`, `description`, `display_order`) VALUES
        ('gal-1', 'deluxe', 'Deluxe Rooms', 'images/deluxe_room_1.jpg', 'Deluxe Room 101 - King Bed Suite', 'Crisp hotel-grade linens, executive work desk, silent split air conditioning, and tranquil campus ambiance.', 1),
        ('gal-2', 'deluxe', 'Deluxe Rooms', 'images/deluxe_room_2.jpg', 'Deluxe Room 102 - Executive Accommodation', 'Spacious layout tailored for visiting university faculty, scholars, and academic guest delegations.', 2),
        ('gal-3', 'deluxe', 'Deluxe Rooms', 'images/deluxe_room_3.jpg', 'Deluxe Room 103 - Triple Bed Setup', 'Comfortable arrangement with 3 individual single beds for delegates and seminar attendees.', 3),
        ('gal-4', 'bathtubs', 'Ensuite Bathtubs', 'images/deluxe_suite.png', 'Private Ensuite Bathroom with Bathtub', 'Every deluxe room features a private bathroom with a deep soaking bathtub, hot/cold shower, and full toiletries.', 4),
        ('gal-5', 'amenities', 'Hospitality Amenities', 'images/standard_room.png', 'In-Room Coffee Station & Fresh Linen', 'Complimentary bottled water, electric kettle, coffee amenities, freshly laundered towels, and soap.', 5),
        ('gal-6', 'campus', 'Campus Grounds', 'images/hero.png', 'ISATU Dumangas Campus Hotel Facade', 'The landmark campus hotel building surrounded by green landscapes, university trees, and secured parking.', 6),
        ('gal-7', 'amenities', 'Hospitality Amenities', 'images/function_hall.jpg', 'Hospitality Seminar & Function Hall', 'Multi-purpose air-conditioned hall for academic forums, banquets, university functions, and gatherings.', 7),
        ('gal-8', 'bathtubs', 'Ensuite Bathtubs', 'images/deluxe_suite.png', 'Sanitized Bathtub with Hot & Cold Water', 'Unwind comfortably after full conference days with clean, sanitized private bathtubs.', 8),
        ('gal-9', 'campus', 'Campus Grounds', 'images/logo.png', 'ISATU Dumangas Campus Hotel Seal', 'Official seal of quality hospitality training and university guest accommodation services.', 9);
        ";
        $pdo->exec($insertSql);
        echo "Default gallery photos seeded successfully (9 items).\n";
    } else {
        echo "Gallery table already has {$count} items.\n";
    }

} catch (Throwable $e) {
    echo "Error: " . $e->getMessage() . "\n";
    exit(1);
}
