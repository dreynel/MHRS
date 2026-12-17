<?php
/**
 * MHRS Native PHP Action - Get Full Synchronized System State from MySQL 8.0
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$state = getFullSystemState($pdo);

jsonResponse([
    'success' => true,
    'role'    => getCurrentRole(),
    'user'    => getCurrentUser(),
    'state'   => $state
]);

