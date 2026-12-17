<?php
/**
 * MHRS Native PHP Action - Clear System Audit Logs
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$pdo->exec("DELETE FROM audit_logs");

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => 'Audit trail logs cleared.',
    'state'   => $state
]);

