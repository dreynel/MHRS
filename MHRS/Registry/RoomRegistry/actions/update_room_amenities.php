<?php
/**
 * MHRS Native PHP Action - Update Room Amenities (Admin Role)
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$roomId = strtolower(sanitizeString($input['roomId'] ?? ($input['id'] ?? ($_GET['id'] ?? ''))));
$amenitiesInput = $input['amenities'] ?? [];

if (empty($roomId)) {
    jsonResponse(['success' => false, 'error' => 'Room ID is required.'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM rooms WHERE id = ? LIMIT 1");
$stmt->execute([$roomId]);
$room = $stmt->fetch();

if (!$room) {
    jsonResponse(['success' => false, 'error' => "Accommodation unit '" . strtoupper($roomId) . "' not found."], 404);
}

// Ensure amenities is a clean array
if (is_string($amenitiesInput)) {
    $amenitiesArr = array_values(array_filter(array_map('trim', explode(',', $amenitiesInput))));
} elseif (is_array($amenitiesInput)) {
    $amenitiesArr = array_values(array_filter(array_map('trim', $amenitiesInput)));
} else {
    $amenitiesArr = [];
}

// Convert to JSON array
$amenitiesJson = json_encode($amenitiesArr, JSON_UNESCAPED_UNICODE);

// Update database (including has_bathtub if specified)
if (isset($input['hasBathtub']) || isset($input['has_bathtub'])) {
    $hasBathtub = !empty($input['hasBathtub'] ?? $input['has_bathtub']) ? 1 : 0;
    $updateStmt = $pdo->prepare("UPDATE rooms SET amenities = ?, has_bathtub = ?, updated_at = NOW() WHERE id = ?");
    $updateStmt->execute([$amenitiesJson, $hasBathtub, $roomId]);
} else {
    $updateStmt = $pdo->prepare("UPDATE rooms SET amenities = ?, updated_at = NOW() WHERE id = ?");
    $updateStmt->execute([$amenitiesJson, $roomId]);
}

// Log Admin Audit Trail
$currentUser = getCurrentUser();
$adminActor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Dr. Roberto Mendoza (Admin)';
$amenitiesListStr = empty($amenitiesArr) ? 'None' : implode(', ', $amenitiesArr);
$auditMsg = "Admin updated amenities for accommodation {$room['name']} (" . strtoupper($room['id']) . "): [{$amenitiesListStr}]";

logAuditAction($pdo, $auditMsg, $adminActor, 'admin');

$state = getFullSystemState($pdo);
jsonResponse([
    'success'   => true,
    'message'   => "Amenities updated for {$room['name']} (" . strtoupper($roomId) . ") successfully!",
    'amenities' => $amenitiesArr,
    'state'     => $state
]);
