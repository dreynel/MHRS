<?php
/**
 * MHRS Native PHP Action - Save Guest Inquiry
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$fullName = sanitizeString($input['fullName'] ?? ($input['name'] ?? ''));
$email = sanitizeString($input['email'] ?? '');
$message = sanitizeString($input['message'] ?? '');

if (empty($fullName) || empty($email) || empty($message)) {
    jsonResponse(['success' => false, 'error' => 'Please complete all inquiry fields.'], 400);
}

$stmt = $pdo->prepare("INSERT INTO inquiries (full_name, email, message, status) VALUES (?, ?, ?, 'Unread')");
$stmt->execute([$fullName, $email, $message]);

logAuditAction($pdo, "Guest inquiry submitted by {$fullName} ({$email})", 'Guest Web Portal', 'inquiry');

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => 'Inquiry sent! Our reception staff will reply shortly.',
    'state'   => $state
]);

