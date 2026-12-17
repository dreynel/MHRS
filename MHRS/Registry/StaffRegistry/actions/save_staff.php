<?php
/**
 * MHRS Native PHP Action - Create / Provision Staff Account
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$name = sanitizeString($input['name'] ?? '');
$email = sanitizeString($input['email'] ?? '');
$role = sanitizeString($input['role'] ?? 'Receptionist');
$shift = sanitizeString($input['shift'] ?? 'Morning Shift (6AM - 2PM)');
$rawPassword = $input['password'] ?? 'password123';

if (empty($name) || empty($email)) {
    jsonResponse(['success' => false, 'error' => 'Employee Name and Email are required.'], 400);
}

$countStmt = $pdo->query("SELECT COUNT(*) AS cnt FROM staff");
$cnt = (int)($countStmt->fetch()['cnt'] ?? 0) + 1;
$staffId = !empty($input['id']) ? sanitizeString($input['id']) : sprintf('stf-%03d', $cnt);

// Ensure unique ID if stf-00X already exists
$checkId = $pdo->prepare("SELECT id FROM staff WHERE id = ?");
$checkId->execute([$staffId]);
if ($checkId->fetch()) {
    $staffId = 'stf-' . strtoupper(substr(uniqid(), -4));
}

$hashedPassword = password_hash($rawPassword, PASSWORD_BCRYPT);

$stmt = $pdo->prepare("
    INSERT INTO staff (id, name, email, password, role, shift, status, last_active)
    VALUES (?, ?, ?, ?, ?, ?, 'Active', 'New Account')
    ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        role = VALUES(role),
        shift = VALUES(shift)
");

$stmt->execute([$staffId, $name, $email, $hashedPassword, $role, $shift]);

logAuditAction($pdo, "Admin provisioned new staff account: {$name} ({$role})", 'Dr. Roberto Mendoza (Admin)', 'admin');

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => "Staff account for {$name} created!",
    'state'   => $state
]);

