<?php
/**
 * MHRS Native PHP Action - Get Gallery Photos
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$category = isset($_GET['category']) ? sanitizeString($_GET['category']) : '';

if (!empty($category) && $category !== 'all') {
    $stmt = $pdo->prepare("SELECT * FROM gallery WHERE category = ? ORDER BY display_order ASC, id ASC");
    $stmt->execute([$category]);
} else {
    $stmt = $pdo->query("SELECT * FROM gallery ORDER BY display_order ASC, id ASC");
}

$photos = array_map('formatGalleryRow', $stmt->fetchAll());

jsonResponse([
    'success' => true,
    'gallery' => $photos
]);
