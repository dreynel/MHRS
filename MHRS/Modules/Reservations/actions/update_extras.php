<?php
/**
 * MHRS Native PHP Action - Update Stay Extras (Additional Persons / Beds on Arrival or During Stay)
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

$extraPersons = max(0, (int)($input['extraPersons'] ?? ($res['extra_persons'] ?? 0)));
$extraPersonRate = max(0.0, (float)($input['extraPersonRate'] ?? ($res['extra_person_rate'] ?? 300.00)));
$extraBeds = max(0, (int)($input['extraBeds'] ?? ($res['extra_beds'] ?? 0)));
$extraBedRate = max(0.0, (float)($input['extraBedRate'] ?? ($res['extra_bed_rate'] ?? 600.00)));
$kidsCount = isset($input['kidsCount']) ? max(0, (int)$input['kidsCount']) : (int)($res['kids_count'] ?? 0);
$extraDetails = sanitizeString($input['extraDetails'] ?? ($res['extra_details'] ?? ''));

// Settle extra amount paid if any
$settlePayment = max(0.0, (float)($input['settlePayment'] ?? 0.00));

$totalNights = max(1, (int)$res['total_nights']);
$baseRate = (float)$res['base_rate_per_night'];
$discPercent = (float)$res['discount_percent'];

// Calculate base room total
$baseRoomTotal = round(($baseRate * $totalNights) * (1 - ($discPercent / 100.0)), 2);

// Calculate extra charges (Kids under 5 are 100% Free)
$extraPersonsCharge = round($extraPersons * $extraPersonRate * $totalNights, 2);
$extraBedsCharge = round($extraBeds * $extraBedRate * $totalNights, 2);
$extraChargesTotal = $extraPersonsCharge + $extraBedsCharge;

// Updated Grand Total
$newTotalAmount = round($baseRoomTotal + $extraChargesTotal, 2);

// Previous amount paid + new settlement
$currentPaid = (float)$res['amount_paid'];
$newAmountPaid = round($currentPaid + $settlePayment, 2);
$newBalance = max(0.00, round($newTotalAmount - $newAmountPaid, 2));

// Payment status update
if ($newBalance <= 0) {
    $paymentStatus = 'Fully Paid (Extras & Balance Settled)';
} else {
    $paymentStatus = 'Partial Payment (Balance: ₱' . number_format($newBalance, 2) . ')';
}

$upd = $pdo->prepare("
    UPDATE reservations
    SET kids_count = ?,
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
        updated_at = NOW()
    WHERE ref_code = ?
");

$upd->execute([
    $kidsCount,
    $extraPersons,
    $extraPersonRate,
    $extraBeds,
    $extraBedRate,
    $extraChargesTotal,
    $extraDetails,
    $newTotalAmount,
    $newAmountPaid,
    $newBalance,
    $paymentStatus,
    $refCode
]);

$currentUser = getCurrentUser();
$actor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Front Desk Receptionist';

$auditItems = [];
if ($extraPersons > 0) $auditItems[] = "{$extraPersons} Extra Person(s) @ ₱" . number_format($extraPersonRate, 0) . "/night (₱" . number_format($extraPersonsCharge, 0) . ")";
if ($extraBeds > 0) $auditItems[] = "{$extraBeds} Extra Bed(s) @ ₱" . number_format($extraBedRate, 0) . "/night (₱" . number_format($extraBedsCharge, 0) . ")";
$itemsStr = empty($auditItems) ? 'No extras' : implode(', ', $auditItems);

$auditMsg = "Front Desk ({$actor}) updated stay extras for guest {$res['guest_name']} ({$refCode}): [{$itemsStr}]. Total Amount: ₱" . number_format($newTotalAmount, 2) . ", Paid: ₱" . number_format($newAmountPaid, 2) . ", Balance: ₱" . number_format($newBalance, 2);
logAuditAction($pdo, $auditMsg, $actor, 'receptionist');

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => "Stay extras and charges updated successfully for {$res['guest_name']} ({$refCode})!",
    'state'   => $state
]);
