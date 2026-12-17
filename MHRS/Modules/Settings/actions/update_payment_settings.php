<?php
/**
 * MHRS Native PHP Action - Update Payment Gateway Configuration in MySQL 8.0
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

requireAdminAuth();

$pdo = getDatabaseConnection();
$input = getJsonInput();

$ewalletInput = $input['ewallet_enabled'] ?? ($input['gcash_enabled'] ?? null);
$ewalletEnabled = $ewalletInput !== null
    ? (($ewalletInput === '1' || $ewalletInput === true || $ewalletInput === 1 || $ewalletInput === 'true') ? '1' : '0')
    : null;

$cashierInput = $input['onsite_cashier_enabled'] ?? ($input['cash_enabled'] ?? null);
$cashierEnabled = $cashierInput !== null
    ? (($cashierInput === '1' || $cashierInput === true || $cashierInput === 1 || $cashierInput === 'true') ? '1' : '0')
    : '1';

$policyNotice = isset($input['policy_notice']) ? sanitizeString($input['policy_notice']) : null;
$reservationPolicyTerms = isset($input['reservation_policy_terms']) ? trim((string)$input['reservation_policy_terms']) : null;

$upsert = $pdo->prepare("
    INSERT INTO payment_settings (setting_key, setting_value) 
    VALUES (?, ?) 
    ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)
");

$changes = [];

if ($ewalletEnabled !== null) {
    $upsert->execute(['ewallet_enabled', $ewalletEnabled]);
    $upsert->execute(['gcash_enabled', $ewalletEnabled]);
    $changes[] = 'E-Wallet: ' . ($ewalletEnabled === '1' ? 'ENABLED' : 'DISABLED');
}

if ($cashierEnabled !== null) {
    $upsert->execute(['onsite_cashier_enabled', $cashierEnabled]);
    $upsert->execute(['cash_enabled', $cashierEnabled]);
    $changes[] = 'On-site Payment (Cashier): ' . ($cashierEnabled === '1' ? 'ENABLED' : 'DISABLED');
}

// Deprecate Online Banking in favor of the two-option policy (E-Wallet & On-site Cashier)
$upsert->execute(['online_banking_enabled', '0']);

if ($policyNotice !== null && $policyNotice !== '') {
    $upsert->execute(['policy_notice', $policyNotice]);
    $changes[] = 'Policy Notice updated';
}

if ($reservationPolicyTerms !== null && $reservationPolicyTerms !== '') {
    $upsert->execute(['reservation_policy_terms', $reservationPolicyTerms]);
    $changes[] = 'Reservation Policy Terms updated';
}

$changeSummary = !empty($changes) ? implode(', ', $changes) : 'Settings verified';
logAuditAction(
    $pdo,
    "Payment Gateway Configuration updated ({$changeSummary}). Campus Cash Policy active.",
    null,
    'admin'
);

$fullState = getFullSystemState($pdo);

jsonResponse([
    'success'  => true,
    'message'  => "Payment Gateway Configuration saved successfully. ({$changeSummary})",
    'settings' => $fullState['paymentSettings'],
    'state'    => $fullState
]);
