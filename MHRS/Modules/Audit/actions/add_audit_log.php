<?php
/**
 * MHRS Native PHP Action - Add System Audit Log
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$action = sanitizeString($input['action'] ?? '');
$user = !empty($input['user']) ? sanitizeString($input['user']) : null;
$type = sanitizeString($input['type'] ?? 'info');

if (!empty($action)) {
    logAuditAction($pdo, $action, $user, $type);
}

$state = getFullSystemState($pdo);
jsonResponse([
    'success'   => true,
    'auditLogs' => $state['auditLogs'],
    'state'     => $state
]);

