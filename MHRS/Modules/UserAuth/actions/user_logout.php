<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * User Auth Action: Guest / Client Sign Out
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$guest = getGuestUser();
if ($guest) {
    try {
        $pdo = getDatabaseConnection();
        logAuditAction(
            $pdo,
            "Guest {$guest['name']} ({$guest['email']}) signed out.",
            "{$guest['name']} (Guest)",
            'auth'
        );
    } catch (Throwable $e) {}
}

logoutGuestUser();

jsonResponse([
    'success' => true,
    'message' => 'Signed out successfully.'
]);
