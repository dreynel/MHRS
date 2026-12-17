<?php
/**
 * MHRS Native PHP Action - Update Room Housekeeping / Maintenance Status
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

requireStaffAuth();

$pdo = getDatabaseConnection();
$input = getJsonInput();

$roomId = strtolower(sanitizeString($input['roomId'] ?? ($input['id'] ?? ($_GET['id'] ?? ''))));
$newStatus = sanitizeString($input['status'] ?? '');
$toggleMaintenance = !empty($input['toggleMaintenance']);

if (empty($roomId)) {
    jsonResponse(['success' => false, 'error' => 'Room ID is required.'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM rooms WHERE id = ? LIMIT 1");
$stmt->execute([$roomId]);
$room = $stmt->fetch();

if (!$room) {
    jsonResponse(['success' => false, 'error' => "Accommodation unit '" . strtoupper($roomId) . "' not found."], 404);
}

$currentUser = getCurrentUser();
$adminActor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Dr. Roberto Mendoza (Admin)';

if ($toggleMaintenance) {
    $newStatus = ($room['status'] === 'Maintenance') ? 'Available' : 'Maintenance';
    $auditMsg = "Admin toggled maintenance on {$room['name']} (" . strtoupper($room['id']) . ") to: {$newStatus}";
    $auditUser = $adminActor;
} else {
    $allowedStatuses = ['Available', 'Occupied', 'Turnover', 'Maintenance'];
    if (!in_array($newStatus, $allowedStatuses, true)) {
        jsonResponse(['success' => false, 'error' => "Invalid room status '{$newStatus}'. Allowed: " . implode(', ', $allowedStatuses)], 400);
    }
    $auditMsg = "Operational status for {$room['name']} (" . strtoupper($room['id']) . ") updated to: {$newStatus}";
    $auditUser = $adminActor;
}

$updateStmt = $pdo->prepare("UPDATE rooms SET status = ? WHERE id = ?");
$updateStmt->execute([$newStatus, $roomId]);

// Detect upcoming affected reservations if room is placed under Maintenance
$affectedReservations = [];
if ($newStatus === 'Maintenance') {
    $today = date('Y-m-d');
    $affStmt = $pdo->prepare("
        SELECT * FROM reservations
        WHERE room_id = ?
          AND status IN ('Pending', 'Approved', 'Confirmed', 'Checked-in')
          AND check_out >= ?
        ORDER BY check_in ASC
    ");
    $affStmt->execute([$roomId, $today]);
    $affectedReservations = array_map('formatReservationRow', $affStmt->fetchAll());
}

logAuditAction($pdo, $auditMsg, $auditUser, 'housekeeping');

$state = getFullSystemState($pdo);
jsonResponse([
    'success'              => true,
    'message'              => 'Room ' . strtoupper($roomId) . ' marked as ' . $newStatus,
    'affectedReservations' => $affectedReservations,
    'state'                => $state
]);

