<?php
/**
 * Migration Script: Add Extra Persons, Extra Beds, and Extra Charges columns to reservations table
 */
require_once __DIR__ . '/../config/db.php';

try {
    $pdo = getDatabaseConnection();

    // Check existing columns
    $existingCols = $pdo->query("SHOW COLUMNS FROM `reservations`")->fetchAll(PDO::FETCH_COLUMN);

    $columnsToAdd = [
        'extra_persons'       => "INT NOT NULL DEFAULT 0 AFTER `guests_count`",
        'extra_person_rate'   => "DECIMAL(10,2) NOT NULL DEFAULT 300.00 AFTER `extra_persons`",
        'extra_beds'          => "INT NOT NULL DEFAULT 0 AFTER `extra_person_rate`",
        'extra_bed_rate'      => "DECIMAL(10,2) NOT NULL DEFAULT 600.00 AFTER `extra_beds`",
        'extra_charges_total' => "DECIMAL(10,2) NOT NULL DEFAULT 0.00 AFTER `extra_bed_rate`",
        'extra_details'       => "TEXT NULL AFTER `extra_charges_total`",
        'checked_in_at'       => "DATETIME NULL AFTER `status`",
        'checked_out_at'      => "DATETIME NULL AFTER `checked_in_at`"
    ];

    foreach ($columnsToAdd as $col => $definition) {
        if (!in_array($col, $existingCols, true)) {
            $pdo->exec("ALTER TABLE `reservations` ADD COLUMN `{$col}` {$definition}");
            echo "Added column '{$col}' to reservations table.\n";
        } else {
            echo "Column '{$col}' already exists in reservations table.\n";
        }
    }

    echo "Migration completed successfully!\n";
} catch (Throwable $e) {
    echo "Migration error: " . $e->getMessage() . "\n";
    exit(1);
}
