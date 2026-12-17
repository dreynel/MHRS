<?php
/**
 * MHRS Native PHP Action - Process Guest Check-Out & Finalize Booking Completion
 * Supports adding extra persons and extra beds on arrival/completion.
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
$kidsCount = isset($input['kidsCount']) ? max(0, (int)$input['kidsCount']) : (int)($res['kids_count'] ?? 0);
$extraDetails = isset($input['extraDetails']) ? sanitizeString($input['extraDetails']) : ($res['extra_details'] ?? '');

$paymentSettled = max(0.0, (float)($input['paymentSettled'] ?? 0.00));
$settlementMethod = sanitizeString($input['settlementMethod'] ?? 'cash');

$totalNights = max(1, (int)$res['total_nights']);
$baseRate = (float)$res['base_rate_per_night'];
$discPercent = (float)$res['discount_percent'];

// Compute base accommodation subtotal
$baseRoomTotal = round(($baseRate * $totalNights) * (1 - ($discPercent / 100.0)), 2);

// Compute extra person and extra bed charges (Kids under 5 are 100% Free)
$extraPersonsTotal = round($extraPersons * $extraPersonRate * $totalNights, 2);
$extraBedsTotal = round($extraBeds * $extraBedRate * $totalNights, 2);
$extraChargesTotal = $extraPersonsTotal + $extraBedsTotal;

// Final Grand Total
$finalTotalAmount = round($baseRoomTotal + $extraChargesTotal, 2);

// Previous paid + settlement at check-out
$prevPaid = (float)$res['amount_paid'];
$finalPaid = round($prevPaid + $paymentSettled, 2);
$finalBalance = max(0.00, round($finalTotalAmount - $finalPaid, 2));

if ($finalBalance <= 0) {
    $paymentStatus = 'Fully Settled & Paid at Check-Out';
} else {
    $paymentStatus = 'Completed (Unsettled Balance: ₱' . number_format($finalBalance, 2) . ')';
}

$updRes = $pdo->prepare("
    UPDATE reservations 
    SET status = 'Completed',
        kids_count = ?,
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
        checked_out_at = NOW(),
        updated_at = NOW()
    WHERE ref_code = ?
");
$updRes->execute([
    $kidsCount,
    $extraPersons,
    $extraPersonRate,
    $extraBeds,
    $extraBedRate,
    $extraChargesTotal,
    $extraDetails,
    $finalTotalAmount,
    $finalPaid,
    $finalBalance,
    $paymentStatus,
    $refCode
]);

// Mark room as Turnover
$updRoom = $pdo->prepare("UPDATE rooms SET status = 'Turnover' WHERE id = ?");
$updRoom->execute([$res['room_id']]);

$currentUser = getCurrentUser();
$actor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Front Desk Receptionist';

$auditExtras = [];
if ($extraPersons > 0) $auditExtras[] = "{$extraPersons} Extra Guest(s) (₱" . number_format($extraPersonsTotal, 0) . ")";
if ($extraBeds > 0) $auditExtras[] = "{$extraBeds} Extra Bed(s) (₱" . number_format($extraBedsTotal, 0) . ")";
$extrasStr = empty($auditExtras) ? 'Standard Booking' : implode(' + ', $auditExtras);

$auditMsg = "Completed stay & check-out for {$res['guest_name']} ({$refCode}) in {$res['room_name']}. Extras on arrival: [{$extrasStr}]. Final Bill: ₱" . number_format($finalTotalAmount, 2) . ", Settled: ₱" . number_format($paymentSettled, 2) . " via " . strtoupper($settlementMethod) . ". Room queued for housekeeping turnover.";
logAuditAction($pdo, $auditMsg, $actor, 'checkout');

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => "Booking completed and guest {$res['guest_name']} checked out successfully! Room queued for housekeeping turnover.",
    'state'   => $state
]);
