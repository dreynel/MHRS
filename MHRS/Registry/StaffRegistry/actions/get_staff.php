<?php
/**
 * MHRS Native PHP Action - Get Staff Accounts
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$stmt = $pdo->query("SELECT * FROM staff ORDER BY id ASC");
$staff = array_map('formatStaffRow', $stmt->fetchAll());

jsonResponse([
    'success' => true,
    'staff'   => $staff
]);

