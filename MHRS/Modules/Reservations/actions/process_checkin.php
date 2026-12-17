<?php
/**
 * MHRS Native PHP Action - Process Guest Check-In
 * Supports recording additional persons and extra beds upon arrival.
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$refCode = sanitizeString($input['refCode'] ?? ($_GET['refCode'] ?? ''));
if (empty($refCode)) {
    jsonResponse(['success' => false, 'error' => 'Reservation Reference Code is required.'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM reservations WHERE ref_code = ? LIMIT 1");
$stmt->execute([$refCode]);
$res = $stmt->fetch();

if (!$res) {
    jsonResponse(['success' => false, 'error' => 'Reservation not found.'], 404);
}

// Extra person & bed counts (support keeping existing if not provided)
$extraPersons = isset($input['extraPersons']) ? max(0, (int)$input['extraPersons']) : (int)($res['extra_persons'] ?? 0);
$extraPersonRate = isset($input['extraPersonRate']) ? max(0.0, (float)$input['extraPersonRate']) : (float)($res['extra_person_rate'] ?? 300.00);
$extraBeds = isset($input['extraBeds']) ? max(0, (int)$input['extraBeds']) : (int)($res['extra_beds'] ?? 0);
$extraBedRate = isset($input['extraBedRate']) ? max(0.0, (float)$input['extraBedRate']) : (float)($res['extra_bed_rate'] ?? 600.00);
$extraDetails = isset($input['extraDetails']) ? sanitizeString($input['extraDetails']) : ($res['extra_details'] ?? '');

$totalNights = max(1, (int)$res['total_nights']);
$baseRate = (float)$res['base_rate_per_night'];
$discPercent = (float)$res['discount_percent'];

// Compute base accommodation subtotal
$baseRoomTotal = round(($baseRate * $totalNights) * (1 - ($discPercent / 100.0)), 2);

// Compute extra person and extra bed charges
$extraPersonsTotal = round($extraPersons * $extraPersonRate * $totalNights, 2);
$extraBedsTotal = round($extraBeds * $extraBedRate * $totalNights, 2);
$extraChargesTotal = $extraPersonsTotal + $extraBedsTotal;

// Updated Total Amount
$newTotalAmount = round($baseRoomTotal + $extraChargesTotal, 2);

// Settle balance on check-in if provided or settle full balance
$settleAmount = isset($input['settleAmount']) ? max(0.0, (float)$input['settleAmount']) : (float)$res['balance'];
$prevPaid = (float)$res['amount_paid'];
$newPaid = round($prevPaid + $settleAmount, 2);
$newBalance = max(0.00, round($newTotalAmount - $newPaid, 2));

if ($newBalance <= 0) {
    $paymentStatus = 'Fully Paid (Balance & Extras Settled at Check-In)';
} else {
    $paymentStatus = 'Check-in Confirmed (Remaining Balance: ₱' . number_format($newBalance, 2) . ')';
}

$updRes = $pdo->prepare("
    UPDATE reservations
    SET status = 'Approved',
        extra_persons = ?,
        extra_person_rate = ?,
        extra_beds = ?,
        extra_bed_rate = ?,
        extra_charges_total = ?,
        extra_details = ?,
        total_amount = ?,
        amount_paid = ?,
        balance = ?,
        payment_status = ?,
        checked_in_at = NOW(),
        updated_at = NOW()
    WHERE ref_code = ?
");
$updRes->execute([
    $extraPersons,
    $extraPersonRate,
    $extraBeds,
    $extraBedRate,
    $extraChargesTotal,
    $extraDetails,
    $newTotalAmount,
    $newPaid,
    $newBalance,
    $paymentStatus,
    $refCode
]);

// Mark room as Occupied
$updRoom = $pdo->prepare("UPDATE rooms SET status = 'Occupied' WHERE id = ?");
$updRoom->execute([$res['room_id']]);

$currentUser = getCurrentUser();
$actor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Front Desk Receptionist';

$auditExtras = [];
if ($extraPersons > 0) $auditExtras[] = "{$extraPersons} Extra Guest(s) (₱" . number_format($extraPersonsTotal, 0) . ")";
if ($extraBeds > 0) $auditExtras[] = "{$extraBeds} Extra Bed(s) (₱" . number_format($extraBedsTotal, 0) . ")";
$extrasStr = empty($auditExtras) ? 'Standard Booking' : implode(' + ', $auditExtras);

$auditMsg = "Checked-in guest {$res['guest_name']} into {$res['room_name']} ({$refCode}). Issued room key card. Extras on arrival: [{$extrasStr}]. Settle at Desk: ₱" . number_format($settleAmount, 2) . ".";
logAuditAction($pdo, $auditMsg, $actor, 'checkin');

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => "Guest {$res['guest_name']} checked in successfully! Key card issued.",
    'state'   => $state
]);
