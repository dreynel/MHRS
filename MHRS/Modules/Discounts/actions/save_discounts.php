<?php
/**
 * MHRS Native PHP Action - Save Institutional Discount Matrix
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

requireAdminAuth();

$pdo = getDatabaseConnection();
$input = getJsonInput();

$defaults = [
    'faculty' => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0],
    'student' => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0],
    'alumni'  => ['type' => 'percent', 'percent' => 10.0, 'amount' => 0.0],
    'partner' => ['type' => 'percent', 'percent' => 10.0, 'amount' => 0.0],
    'senior'  => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0],
    'pwd'     => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0],
];

$configsInput = isset($input['configs']) && is_array($input['configs']) ? $input['configs'] : [];
$savedConfigs = [];

$stmt = $pdo->prepare("
    INSERT INTO discount_settings (affiliation_key, discount_type, discount_percent, discount_amount)
    VALUES (?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
        discount_type = VALUES(discount_type),
        discount_percent = VALUES(discount_percent),
        discount_amount = VALUES(discount_amount)
");

$summaryParts = [];
foreach ($defaults as $key => $def) {
    $cfg = $configsInput[$key] ?? [];
    $type = strtolower(sanitizeString($cfg['type'] ?? ($input["{$key}_type"] ?? 'percent')));
    if (!in_array($type, ['percent', 'fixed'], true)) {
        $type = 'percent';
    }

    if ($type === 'fixed') {
        $amount = max(0.0, (float)($cfg['amount'] ?? ($cfg['value'] ?? ($input["{$key}_amount"] ?? ($input[$key] ?? 0)))));
        $percent = 0.0;
        $summaryParts[] = ucfirst($key) . ': ₱' . number_format($amount, 2);
    } else {
        $percent = max(0.0, min(100.0, (float)($cfg['percent'] ?? ($cfg['value'] ?? ($input[$key] ?? $def['percent'])))));
        $amount = 0.0;
        $summaryParts[] = ucfirst($key) . ": {$percent}%";
    }

    $stmt->execute([$key, $type, $percent, $amount]);
    $savedConfigs[$key] = ['type' => $type, 'percent' => $percent, 'amount' => $amount];
}

// Automatically update active Pending reservations to reflect the new discount rate/amount
$updatedCount = 0;
try {
    $pendingStmt = $pdo->query("
        SELECT id, affiliation, base_rate_per_night, total_nights, payment_term, payment_method, amount_paid
        FROM reservations
        WHERE status = 'Pending'
    ");
    $pendingRows = $pendingStmt->fetchAll();

    $updResStmt = $pdo->prepare("
        UPDATE reservations
        SET discount_type = ?,
            discount_percent = ?,
            discount_amount = ?,
            total_amount = ?,
            balance = ?
        WHERE id = ?
    ");

    foreach ($pendingRows as $row) {
        $aff = strtolower(trim((string)$row['affiliation']));
        if (!isset($savedConfigs[$aff])) {
            continue;
        }
        $cfg = $savedConfigs[$aff];
        $baseTotal = (float)$row['base_rate_per_night'] * max(1, (int)$row['total_nights']);
        if ($cfg['type'] === 'fixed') {
            $computedDiscount = min($baseTotal, $cfg['amount']);
            $discPct = $baseTotal > 0 ? round(($computedDiscount / $baseTotal) * 100, 2) : 0.0;
        } else {
            $discPct = $cfg['percent'];
            $computedDiscount = round(($baseTotal * $discPct) / 100.0, 2);
        }
        $newTotal = max(0.0, round($baseTotal - $computedDiscount, 2));
        $amountPaid = (float)$row['amount_paid'];
        $newBalance = max(0.0, round($newTotal - $amountPaid, 2));

        $updResStmt->execute([
            $cfg['type'],
            $discPct,
            $computedDiscount,
            $newTotal,
            $newBalance,
            $row['id']
        ]);
        $updatedCount++;
    }
} catch (Throwable $e) {
    // Non-fatal; discount settings are still saved
}

$currentUser = getCurrentUser();
$actor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Dr. Roberto Mendoza (Admin)';

logAuditAction(
    $pdo,
    "Admin updated Institutional Discount Policy (" . implode(', ', $summaryParts) . "). Auto-updated {$updatedCount} pending reservation(s).",
    $actor,
    'admin'
);

$state = getFullSystemState($pdo);
jsonResponse([
    'success'                  => true,
    'message'                  => "Discount policy updated! {$updatedCount} pending reservation(s) were automatically recalculated.",
    'updatedReservationsCount' => $updatedCount,
    'state'                    => $state
]);

