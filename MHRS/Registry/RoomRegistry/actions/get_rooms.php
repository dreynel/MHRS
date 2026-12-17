<?php
/**
 * MHRS Native PHP Action - Get All Rooms
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$category = isset($_GET['category']) ? sanitizeString($_GET['category']) : 'all';

if ($category && $category !== 'all') {
    $stmt = $pdo->prepare("SELECT * FROM rooms WHERE category = ? ORDER BY id ASC");
    $stmt->execute([$category]);
} else {
    $stmt = $pdo->query("SELECT * FROM rooms ORDER BY id ASC");
}

$rooms = array_map('formatRoomRow', $stmt->fetchAll());
jsonResponse([
    'success' => true,
    'rooms'   => $rooms
]);

