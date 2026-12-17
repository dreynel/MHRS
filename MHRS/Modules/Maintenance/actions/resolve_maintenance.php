<?php
/**
 * MHRS Native PHP Action - Resolve Room Maintenance Schedule
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

requireStaffAuth();

$pdo = getDatabaseConnection();
$input = getJsonInput();

$id = (int)($input['id'] ?? ($_GET['id'] ?? 0));
if ($id <= 0) {
    jsonResponse(['success' => false, 'error' => 'Maintenance record ID is required.'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM room_maintenance WHERE id = ? LIMIT 1");
$stmt->execute([$id]);
$record = $stmt->fetch();
if (!$record) {
    jsonResponse(['success' => false, 'error' => 'Maintenance record not found.'], 404);
}

$pdo->prepare("UPDATE room_maintenance SET status = 'Resolved' WHERE id = ?")->execute([$id]);

// Restore room to Available if no other active In Progress maintenance exists for this room
$activeCheck = $pdo->prepare("SELECT COUNT(*) FROM room_maintenance WHERE room_id = ? AND status = 'In Progress'");
$activeCheck->execute([$record['room_id']]);
if ((int)$activeCheck->fetchColumn() === 0) {
    $pdo->prepare("UPDATE rooms SET status = 'Available' WHERE id = ? AND status = 'Maintenance'")->execute([$record['room_id']]);
}

$currentUser = getCurrentUser();
$actor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Front Desk / Admin';

logAuditAction(
    $pdo,
    "Maintenance #{$id} for room " . strtoupper($record['room_id']) . " marked as Resolved.",
    $actor,
    'housekeeping'
);

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => 'Maintenance marked as resolved and room availability updated.',
    'state'   => $state
]);
