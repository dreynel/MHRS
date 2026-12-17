<?php
/**
 * MHRS Native PHP Action - Schedule or Report Room Maintenance / Unexpected Issue
 * Accessible by both Admin and Receptionist. Detects affected upcoming reservations.
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

requireStaffAuth();

$pdo = getDatabaseConnection();
$input = getJsonInput();

$roomId = strtolower(sanitizeString($input['roomId'] ?? ($input['room_id'] ?? '')));
$startDate = sanitizeString($input['startDate'] ?? ($input['start_date'] ?? date('Y-m-d')));
$endDate = sanitizeString($input['endDate'] ?? ($input['end_date'] ?? $startDate));
$issueType = sanitizeString($input['issueType'] ?? ($input['issue_type'] ?? 'Scheduled'));
$reason = sanitizeString($input['reason'] ?? '');
$notes = sanitizeString($input['notes'] ?? '');
$markRoomNow = !isset($input['markRoomNow']) || !empty($input['markRoomNow']);

if (empty($roomId) || empty($reason)) {
    jsonResponse(['success' => false, 'error' => 'Room and maintenance reason are required.'], 400);
}

if (strtotime($endDate) < strtotime($startDate)) {
    $endDate = $startDate;
}

if (!in_array($issueType, ['Scheduled', 'Unexpected'], true)) {
    $issueType = 'Scheduled';
}

$roomStmt = $pdo->prepare("SELECT * FROM rooms WHERE id = ? LIMIT 1");
$roomStmt->execute([$roomId]);
$room = $roomStmt->fetch();
if (!$room) {
    jsonResponse(['success' => false, 'error' => 'Selected room not found.'], 404);
}

$currentUser = getCurrentUser();
$actor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Front Desk / Admin';

$today = date('Y-m-d');
$maintStatus = ($issueType === 'Unexpected' || ($startDate <= $today && $endDate >= $today)) ? 'In Progress' : 'Scheduled';

$ins = $pdo->prepare("
    INSERT INTO room_maintenance (room_id, start_date, end_date, issue_type, reason, notes, status, reported_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
");
$ins->execute([$roomId, $startDate, $endDate, $issueType, $reason, $notes, $maintStatus, $actor]);
$newId = (int)$pdo->lastInsertId();

// Immediately flag room as Maintenance if active today or unexpected incident
if ($markRoomNow && ($maintStatus === 'In Progress' || $issueType === 'Unexpected')) {
    $pdo->prepare("UPDATE rooms SET status = 'Maintenance' WHERE id = ?")->execute([$roomId]);
}

// Find all affected reservations overlapping this maintenance window
$affStmt = $pdo->prepare("
    SELECT * FROM reservations
    WHERE room_id = ?
      AND status IN ('Pending', 'Approved', 'Confirmed', 'Checked-in')
      AND check_in <= ?
      AND check_out >= ?
    ORDER BY check_in ASC
");
$affStmt->execute([$roomId, $endDate, $startDate]);
$affectedReservations = array_map('formatReservationRow', $affStmt->fetchAll());

logAuditAction(
    $pdo,
    "{$issueType} maintenance logged for {$room['name']} ({$startDate} to {$endDate}): {$reason}. Affected bookings: " . count($affectedReservations),
    $actor,
    'housekeeping'
);

$state = getFullSystemState($pdo);
jsonResponse([
    'success'              => true,
    'message'              => "{$issueType} maintenance saved for {$room['name']} ({$startDate} to {$endDate}).",
    'maintenanceId'        => $newId,
    'affectedReservations' => $affectedReservations,
    'state'                => $state
]);
