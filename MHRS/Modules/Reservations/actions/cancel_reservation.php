<?php
/**
 * MHRS Native PHP Action - Cancel Reservation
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

if ($res['status'] === 'Completed') {
    jsonResponse(['success' => false, 'error' => 'Cannot cancel a completed stay.'], 400);
}

$upd = $pdo->prepare("UPDATE reservations SET status = 'Cancelled', payment_status = 'Cancelled' WHERE ref_code = ?");
$upd->execute([$refCode]);

// If room was blocked by this reservation, check if room can be released
if ($res['status'] === 'Approved') {
    $checkOccupied = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE room_id = ? AND status = 'Approved' AND CURDATE() >= check_in AND CURDATE() < check_out");
    $checkOccupied->execute([$res['room_id']]);
    if ((int)$checkOccupied->fetchColumn() === 0) {
        $pdo->prepare("UPDATE rooms SET status = 'Available' WHERE id = ?")->execute([$res['room_id']]);
    }
}

require_once __DIR__ . '/../../Notifications/BrevoEmailService.php';

$currentUser = getCurrentUser();
$staffName = $currentUser ? $currentUser['name'] : 'Guest / System';
logAuditAction($pdo, "Reservation {$refCode} for {$res['guest_name']} was cancelled.", $staffName, 'receptionist');

// Dispatch Brevo cancellation notice to guest
BrevoEmailService::sendReservationDeclined(
    $res,
    "Your reservation has been cancelled per your request or system notice."
);

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => "Reservation {$refCode} has been cancelled.",
    'state'   => $state
]);

