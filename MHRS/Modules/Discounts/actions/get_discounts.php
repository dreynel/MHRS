<?php
/**
 * MHRS Native PHP Action - Get Institutional Discount Matrix
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$stmt = $pdo->query("SELECT affiliation_key, discount_percent FROM discount_settings");
$discounts = ['faculty' => 20, 'student' => 20, 'alumni' => 10, 'partner' => 10, 'senior' => 20, 'pwd' => 20];
foreach ($stmt->fetchAll() as $row) {
    $discounts[$row['affiliation_key']] = (float)$row['discount_percent'];
}

jsonResponse([
    'success'   => true,
    'discounts' => $discounts
]);

