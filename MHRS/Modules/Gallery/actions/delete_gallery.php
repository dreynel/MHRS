<?php
/**
 * MHRS Native PHP Action - Delete Gallery Photo
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$currentUserCheck = getCurrentUser();
if (!$currentUserCheck || strtolower($currentUserCheck['role'] ?? '') !== 'admin') {
    jsonResponse(['success' => false, 'error' => 'Administrator privileges required.'], 403);
}

$pdo = getDatabaseConnection();
$input = getJsonInput();

$id = sanitizeString($input['id'] ?? ($_GET['id'] ?? ''));

if (empty($id)) {
    jsonResponse(['success' => false, 'error' => 'Photo ID is required.'], 400);
}

// 1. Verify photo exists
$checkStmt = $pdo->prepare("SELECT * FROM gallery WHERE id = ? LIMIT 1");
$checkStmt->execute([$id]);
$photo = $checkStmt->fetch();

if (!$photo) {
    jsonResponse(['success' => false, 'error' => "Gallery photo '{$id}' not found."], 404);
}

// 2. Delete photo record
$stmt = $pdo->prepare("DELETE FROM gallery WHERE id = ?");
$stmt->execute([$id]);

// Optionally clean up uploaded file if it was uploaded to uploads/gallery
if (!empty($photo['src']) && str_starts_with($photo['src'], 'uploads/gallery/')) {
    $filePath = dirname(dirname(dirname(__DIR__))) . '/' . $photo['src'];
    if (file_exists($filePath)) {
        @unlink($filePath);
    }
}

$currentUser = getCurrentUser();
$adminActor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Dr. Roberto Mendoza (Admin)';
logAuditAction(
    $pdo,
    "Admin removed photo '{$photo['title']}' ({$photo['id']}) from hotel gallery.",
    $adminActor,
    'admin'
);

$state = getFullSystemState($pdo);

jsonResponse([
    'success' => true,
    'message' => "Photo '{$photo['title']}' removed from gallery.",
    'state'   => $state
]);
