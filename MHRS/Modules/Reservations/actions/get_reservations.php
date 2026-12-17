<?php
/**
 * MHRS Native PHP Action - Get Reservations
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$stmt = $pdo->query("SELECT * FROM reservations ORDER BY id DESC");
$reservations = array_map('formatReservationRow', $stmt->fetchAll());

jsonResponse([
    'success'      => true,
    'reservations' => $reservations
]);

