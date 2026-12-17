<?php
/**
 * MHRS Native PHP Action - Delete Room Inventory Unit
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$roomId = strtolower(sanitizeString($input['roomId'] ?? ($input['id'] ?? ($_GET['id'] ?? ''))));
if (empty($roomId)) {
    jsonResponse(['success' => false, 'error' => 'Room ID is required.'], 400);
}

// 1. Verify room exists
$checkStmt = $pdo->prepare("SELECT * FROM rooms WHERE id = ? LIMIT 1");
$checkStmt->execute([$roomId]);
$room = $checkStmt->fetch();

if (!$room) {
    jsonResponse(['success' => false, 'error' => "Accommodation unit '" . strtoupper($roomId) . "' not found."], 404);
}

// 2. Check if active reservations exist for this room
$resCheckStmt = $pdo->prepare("
    SELECT COUNT(*) FROM reservations 
    WHERE LOWER(room_id) = ? AND status IN ('Confirmed', 'Checked-in', 'Pending')
");
$resCheckStmt->execute([$roomId]);
$activeCount = (int)$resCheckStmt->fetchColumn();

if ($activeCount > 0) {
    jsonResponse([
        'success' => false, 
        'error'   => "Cannot delete " . strtoupper($roomId) . " ({$room['name']}). There are {$activeCount} active or pending reservation(s) assigned to this room."
    ], 400);
}

// 3. Delete room
$stmt = $pdo->prepare("DELETE FROM rooms WHERE id = ?");
$stmt->execute([$roomId]);

$currentUser = getCurrentUser();
$adminActor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Dr. Roberto Mendoza (Admin)';
logAuditAction($pdo, "Admin removed accommodation unit {$room['name']} (" . strtoupper($roomId) . ") from room inventory.", $adminActor, 'admin');

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => 'Accommodation ' . strtoupper($roomId) . ' removed from inventory.',
    'state'   => $state
]);

