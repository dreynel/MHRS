<?php
/**
 * MHRS Native PHP Action - Toggle Staff Account Active/Inactive Status
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$staffId = sanitizeString($input['staffId'] ?? ($input['id'] ?? ($_GET['id'] ?? '')));
if (empty($staffId)) {
    jsonResponse(['success' => false, 'error' => 'Staff ID is required.'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM staff WHERE id = ? LIMIT 1");
$stmt->execute([$staffId]);
$staffMember = $stmt->fetch();

if (!$staffMember) {
    jsonResponse(['success' => false, 'error' => 'Staff account not found.'], 404);
}

$newStatus = ($staffMember['status'] === 'Active') ? 'Inactive' : 'Active';
$updateStmt = $pdo->prepare("UPDATE staff SET status = ? WHERE id = ?");
$updateStmt->execute([$newStatus, $staffId]);

logAuditAction($pdo, "Admin updated status for staff {$staffMember['name']} to: {$newStatus}", 'Dr. Roberto Mendoza (Admin)', 'admin');

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => "Staff member {$staffMember['name']} is now {$newStatus}",
    'state'   => $state
]);

