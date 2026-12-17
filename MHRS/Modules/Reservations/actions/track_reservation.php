<?php
/**
 * MHRS Native PHP Action - Guest Lookup Tracker Search
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$query = sanitizeString($_GET['q'] ?? ($_GET['query'] ?? ''));

if (empty($query)) {
    jsonResponse(['success' => false, 'error' => 'Please enter a Reference Code or Email.', 'results' => []], 400);
}

$stmt = $pdo->prepare("
    SELECT * FROM reservations
    WHERE LOWER(ref_code) = LOWER(?)
       OR LOWER(email) = LOWER(?)
       OR ref_code LIKE ?
    ORDER BY id DESC
");
$stmt->execute([$query, $query, "%{$query}%"]);
$results = array_map('formatReservationRow', $stmt->fetchAll());

jsonResponse([
    'success' => true,
    'results' => $results
]);

