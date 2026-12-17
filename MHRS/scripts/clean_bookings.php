<?php
require_once __DIR__ . '/../config/db.php';

try {
    $pdo = getDatabaseConnection();
    
    // Disable FK checks if any
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 0");

    // Clean all data in reservations table
    $pdo->exec("TRUNCATE TABLE `reservations`");

    // Reset AUTO_INCREMENT to 1
    $pdo->exec("ALTER TABLE `reservations` AUTO_INCREMENT = 1");

    $pdo->exec("SET FOREIGN_KEY_CHECKS = 1");

    $count = $pdo->query("SELECT COUNT(*) FROM `reservations`")->fetchColumn();
    echo "SUCCESS: reservations table cleaned. Current total bookings = " . $count . PHP_EOL;

} catch (Exception $e) {
    echo "ERROR: " . $e->getMessage() . PHP_EOL;
}
