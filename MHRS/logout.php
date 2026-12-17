<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Native PHP Logout Script
 */
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/config/session.php';
require_once __DIR__ . '/config/helpers.php';

try {
    if (isAuthenticated()) {
        $pdo = getDatabaseConnection();
        $user = getCurrentUser();
        logAuditAction($pdo, "Staff member {$user['name']} ({$user['role']}) signed out.", "{$user['name']} ({$user['role']})", 'auth');
    }
} catch (Throwable $e) {
    // Ignore
}

logoutUser();
header('Location: admin/index.php');
exit;

