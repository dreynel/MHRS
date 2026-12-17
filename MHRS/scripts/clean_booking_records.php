<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Maintenance Script: Clean All Booking Records & Reset Room Status
 */
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/helpers.php';

try {
    $pdo = getDatabaseConnection();

    // 1. Count current reservations
    $count = $pdo->query("SELECT COUNT(*) FROM reservations")->fetchColumn();
    echo "Found {$count} reservation(s) to remove.\n";

    // 2. Clear reservations table and reset AUTO_INCREMENT
    $pdo->exec("TRUNCATE TABLE `reservations`");
    echo "Successfully truncated `reservations` table.\n";

    // 3. Reset all room status to Available
    $pdo->exec("UPDATE `rooms` SET `status` = 'Available'");
    echo "Successfully reset all room units to 'Available'.\n";

    // 4. Remove uploaded test receipts (preserving sample_receipt.png)
    $receiptsDir = __DIR__ . '/../uploads/receipts';
    if (is_dir($receiptsDir)) {
        $files = scandir($receiptsDir);
        $deletedCount = 0;
        foreach ($files as $file) {
            if ($file === '.' || $file === '..' || $file === 'sample_receipt.png' || $file === '.gitkeep') {
                continue;
            }
            $filePath = $receiptsDir . '/' . $file;
            if (is_file($filePath)) {
                unlink($filePath);
                $deletedCount++;
            }
        }
        echo "Cleaned {$deletedCount} uploaded receipt file(s) from uploads/receipts.\n";
    }

    // 5. Add audit log
    logAuditAction(
        $pdo,
        'Cleaned all test booking records and reset all room statuses to Available',
        'System Maintenance',
        'system'
    );
    echo "Recorded audit log entry.\n";

    echo "\nAll booking records cleaned successfully!\n";
} catch (Throwable $e) {
    echo "Error cleaning booking records: " . $e->getMessage() . "\n";
    exit(1);
}
