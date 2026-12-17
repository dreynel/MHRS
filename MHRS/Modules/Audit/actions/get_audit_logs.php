<?php
/**
 * MHRS Native PHP Action - Get System Audit Logs
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$stmt = $pdo->query("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 100");
$logs = array_map('formatAuditRow', $stmt->fetchAll());

jsonResponse([
    'success'   => true,
    'auditLogs' => $logs
]);

