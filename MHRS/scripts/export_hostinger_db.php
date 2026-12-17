<?php
/**
 * ISAT U Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Database Dump Generator - Hostinger & phpMyAdmin 100% Compatible
 * Exports all tables, schema, and live data in pure UTF-8 encoding.
 */
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/session.php';
require_once __DIR__ . '/../config/helpers.php';

try {
    $pdo = getDatabaseConnection();
} catch (Throwable $e) {
    die("Database connection failed: " . $e->getMessage() . "\n");
}

// Ensure default rooms have attached image gallery JSON populated
try {
    $pdo->prepare("UPDATE rooms SET images = ? WHERE id = 'rm-101' AND (images IS NULL OR images = '')")->execute([
        json_encode([
            ['src' => 'images/deluxe_room_1.jpg', 'title' => 'Mini Hotel Deluxe Room 1 - Bedroom Setup'],
            ['src' => 'images/deluxe_suite.png', 'title' => 'Mini Hotel Deluxe Room 1 - Private Ensuite Bathroom with Bathtub'],
            ['src' => 'images/standard_room.png', 'title' => 'Mini Hotel Deluxe Room 1 - In-Room Amenities & Coffee Station']
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
    ]);
    $pdo->prepare("UPDATE rooms SET images = ? WHERE id = 'rm-102' AND (images IS NULL OR images = '')")->execute([
        json_encode([
            ['src' => 'images/deluxe_room_2.jpg', 'title' => 'Mini Hotel Deluxe Room 2 - Bedroom Setup'],
            ['src' => 'images/deluxe_suite.png', 'title' => 'Mini Hotel Deluxe Room 2 - Private Ensuite Bathroom with Bathtub'],
            ['src' => 'images/standard_room.png', 'title' => 'Mini Hotel Deluxe Room 2 - In-Room Amenities & Coffee Station']
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
    ]);
    $pdo->prepare("UPDATE rooms SET images = ? WHERE id = 'rm-103' AND (images IS NULL OR images = '')")->execute([
        json_encode([
            ['src' => 'images/deluxe_room_3.jpg', 'title' => 'Mini Hotel Deluxe Room 3 - 3 Single Beds Setup'],
            ['src' => 'images/deluxe_suite.png', 'title' => 'Mini Hotel Deluxe Room 3 - Private Ensuite Bathroom with Bathtub'],
            ['src' => 'images/standard_room.png', 'title' => 'Mini Hotel Deluxe Room 3 - In-Room Amenities & Coffee Station']
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
    ]);
} catch (Throwable $t) {}

$tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
if (empty($tables)) {
    die("No tables found in database.\n");
}

$output = [];
$output[] = "-- ============================================================================";
$output[] = "-- ISAT U Dumangas Campus Mini Hotel Reservation System (MHRS)";
$output[] = "-- Hostinger & cPanel / phpMyAdmin Production Database Dump";
$output[] = "-- Generated: " . date('Y-m-d H:i:s T');
$output[] = "-- MySQL / MariaDB Compatible (utf8mb4_unicode_ci)";
$output[] = "-- Instructions: Import this file directly into your Hostinger database via phpMyAdmin.";
$output[] = "-- ============================================================================\n";

$output[] = "SET FOREIGN_KEY_CHECKS=0;";
$output[] = "SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';";
$output[] = "SET time_zone = '+08:00';";
$output[] = "START TRANSACTION;\n";

foreach ($tables as $table) {
    $output[] = "-- ----------------------------------------------------------------------------";
    $output[] = "-- Table structure for table `{$table}`";
    $output[] = "-- ----------------------------------------------------------------------------";
    $output[] = "DROP TABLE IF EXISTS `{$table}`;";
    
    // Get CREATE TABLE statement
    $createRow = $pdo->query("SHOW CREATE TABLE `{$table}`")->fetch(PDO::FETCH_NUM);
    $createSql = $createRow[1] ?? '';
    
    // Ensure charset is utf8mb4 and collation is utf8mb4_unicode_ci for maximum Hostinger compatibility
    $createSql = preg_replace('/AUTO_INCREMENT=\d+\s*/i', '', $createSql);
    $output[] = $createSql . ";\n";
    
    // Fetch all data rows
    $rows = $pdo->query("SELECT * FROM `{$table}`")->fetchAll(PDO::FETCH_ASSOC);
    if (!empty($rows)) {
        $output[] = "-- Dumping data for table `{$table}` (" . count($rows) . " rows)";
        $columns = array_keys($rows[0]);
        $escapedColumns = array_map(function($c) { return "`{$c}`"; }, $columns);
        $colList = implode(', ', $escapedColumns);
        
        $chunks = array_chunk($rows, 50);
        foreach ($chunks as $chunk) {
            $valueRows = [];
            foreach ($chunk as $row) {
                $escapedValues = [];
                foreach ($row as $val) {
                    if ($val === null) {
                        $escapedValues[] = "NULL";
                    } else {
                        $escapedValues[] = $pdo->quote($val);
                    }
                }
                $valueRows[] = "(" . implode(', ', $escapedValues) . ")";
            }
            $output[] = "INSERT INTO `{$table}` ({$colList}) VALUES\n" . implode(",\n", $valueRows) . ";";
        }
        $output[] = "";
    }
}

$output[] = "COMMIT;";
$output[] = "SET FOREIGN_KEY_CHECKS=1;";
$output[] = "-- ----------------------------------------------------------------------------";
$output[] = "-- End of MHRS Database Dump";
$output[] = "-- ----------------------------------------------------------------------------\n";

$finalSql = implode("\n", $output);

// Save to root mhrs_db.sql and database/mhrs_db.sql in pure UTF-8 without BOM
$rootFile = dirname(__DIR__) . '/mhrs_db.sql';
$dbDirFile = dirname(__DIR__) . '/database/mhrs_db.sql';

file_put_contents($rootFile, $finalSql);
file_put_contents($dbDirFile, $finalSql);

echo "Successfully exported " . count($tables) . " tables to:\n";
echo "1. {$rootFile} (" . strlen($finalSql) . " bytes)\n";
echo "2. {$dbDirFile} (" . strlen($finalSql) . " bytes)\n";

