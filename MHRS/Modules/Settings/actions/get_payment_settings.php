<?php
/**
 * MHRS Native PHP Action - Get Payment Gateway Configuration from MySQL 8.0
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();

$settings = [
    'cash_enabled'           => true,
    'gcash_enabled'          => false,
    'online_banking_enabled' => false,
    'policy_notice'          => 'In accordance with current campus policy, online payment is temporarily disabled. Reservations are settled in cash at the Front Desk upon arrival on a First-Come, First-Served basis.'
];

try {
    $stmt = $pdo->query("SELECT setting_key, setting_value, label, description FROM payment_settings");
    $rawRows = $stmt->fetchAll();
    foreach ($rawRows as $row) {
        $key = $row['setting_key'];
        $val = $row['setting_value'];
        if ($key === 'cash_enabled' || $key === 'gcash_enabled' || $key === 'online_banking_enabled') {
            $settings[$key] = ($val === '1' || $val === 'true' || $val === true);
        } else {
            $settings[$key] = $val;
        }
    }
} catch (Throwable $t) {
    // Return fallback settings
}

jsonResponse([
    'success'  => true,
    'settings' => $settings
]);
