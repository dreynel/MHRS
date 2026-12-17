<?php
/**
 * MHRS Native PHP Action - Create or Update Gallery Photo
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

$id = sanitizeString($input['id'] ?? '');
$title = sanitizeString($input['title'] ?? '');
$category = strtolower(sanitizeString($input['category'] ?? 'deluxe'));
$categoryLabel = sanitizeString($input['categoryLabel'] ?? ($input['category_label'] ?? ''));
$src = sanitizeString($input['src'] ?? '');
$description = sanitizeString($input['description'] ?? '');
$displayOrder = isset($input['displayOrder']) ? (int)$input['displayOrder'] : (isset($input['display_order']) ? (int)$input['display_order'] : 0);

if (empty($title)) {
    jsonResponse(['success' => false, 'error' => 'Photo Title is required.'], 400);
}

if (empty($src)) {
    jsonResponse(['success' => false, 'error' => 'Photo image source or upload is required.'], 400);
}

if (empty($category)) {
    $category = 'deluxe';
}

if (empty($categoryLabel)) {
    $labelsMap = [
        'deluxe'    => 'Deluxe Rooms',
        'bathtubs'  => 'Ensuite Bathtubs',
        'amenities' => 'Hospitality Amenities',
        'campus'    => 'Campus Grounds'
    ];
    $categoryLabel = $labelsMap[$category] ?? ucwords(str_replace(['_', '-'], ' ', $category));
}

// Check if photo exists for update vs insert
$isEdit = false;
$existingPhoto = null;
if (!empty($id)) {
    $checkStmt = $pdo->prepare("SELECT * FROM gallery WHERE id = ? LIMIT 1");
    $checkStmt->execute([$id]);
    $existingPhoto = $checkStmt->fetch();
    if ($existingPhoto) {
        $isEdit = true;
    }
}

$currentUser = getCurrentUser();
$adminActor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Dr. Roberto Mendoza (Admin)';

if ($isEdit) {
    // Update existing photo
    $updateStmt = $pdo->prepare("
        UPDATE gallery 
        SET category = ?, category_label = ?, src = ?, title = ?, description = ?, display_order = ?
        WHERE id = ?
    ");
    $updateStmt->execute([
        $category,
        $categoryLabel,
        $src,
        $title,
        $description,
        $displayOrder,
        $id
    ]);

    logAuditAction(
        $pdo,
        "Admin updated gallery photo: '{$title}' ({$categoryLabel})",
        $adminActor,
        'admin'
    );
    $msg = "Gallery photo '{$title}' updated successfully!";
} else {
    // Generate new ID if not set
    if (empty($id)) {
        $id = 'gal-' . round(microtime(true) * 1000);
    }

    // Insert new photo
    $insertStmt = $pdo->prepare("
        INSERT INTO gallery (id, category, category_label, src, title, description, display_order)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ");
    $insertStmt->execute([
        $id,
        $category,
        $categoryLabel,
        $src,
        $title,
        $description,
        $displayOrder
    ]);

    logAuditAction(
        $pdo,
        "Admin added new photo to hotel gallery: '{$title}' ({$categoryLabel})",
        $adminActor,
        'admin'
    );
    $msg = "New photo '{$title}' added to gallery successfully!";
}

$state = getFullSystemState($pdo);

jsonResponse([
    'success' => true,
    'message' => $msg,
    'id'      => $id,
    'state'   => $state
]);
