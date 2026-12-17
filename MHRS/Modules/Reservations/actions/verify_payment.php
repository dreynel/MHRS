<?php
/**
 * MHRS Native PHP Action - Verify or Flag Guest Payment (Receptionist Audit)
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';
require_once __DIR__ . '/../../Notifications/BrevoEmailService.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$refCode = sanitizeString($input['refCode'] ?? ($_GET['refCode'] ?? ''));
$decision = sanitizeString($input['decision'] ?? 'approve'); // 'approve' or 'reject'

if (empty($refCode)) {
    jsonResponse(['success' => false, 'error' => 'Reservation Reference Code is required.'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM reservations WHERE ref_code = ? LIMIT 1");
$stmt->execute([$refCode]);
$res = $stmt->fetch();

if (!$res) {
    jsonResponse(['success' => false, 'error' => 'Reservation not found.'], 404);
}

// Strict RBAC: Reservation approval is only permitted for Receptionist accounts.
$currentUser = getCurrentUser();
$callerRole = strtolower($currentUser['role'] ?? '');
if ($callerRole === 'admin') {
    jsonResponse([
        'success' => false,
        'error'   => 'Approval authority is strictly restricted to Front Desk Receptionists. Administrators oversee reports and manage receptionist accounts.'
    ], 403);
}

if ($decision === 'reject') {
    $paymentStatus = 'Declined / Payment Unverified';
    $status = 'Declined';
    $upd = $pdo->prepare("UPDATE reservations SET payment_status = ?, status = ? WHERE ref_code = ?");
    $upd->execute([$paymentStatus, $status, $refCode]);

    $currentUser = getCurrentUser();
    $staffName = $currentUser ? $currentUser['name'] : 'Front Desk Receptionist';
    logAuditAction($pdo, "Reservation {$refCode} for {$res['guest_name']} was declined by {$staffName}.", $staffName, 'receptionist');

    // Dispatch Brevo notification to guest
    $mailRes = BrevoEmailService::sendReservationDeclined(
        $res,
        "Your booking request could not be confirmed as payment deposit was unverified or the reservation was declined by the Front Desk."
    );
    if ($mailRes['success']) {
        logAuditAction($pdo, "Brevo email sent to {$res['email']} notifying reservation {$refCode} declined.", 'Brevo Email Service', 'system');
    } else {
        logAuditAction($pdo, "Brevo email notice failed for {$res['email']}: " . ($mailRes['error'] ?? 'Unknown error'), 'Brevo Email Service', 'system');
    }

    $msg = "Reservation {$refCode} has been declined.";
} else {
    // First-Come, First-Served Rule Validation:
    // Check if another reservation for this room with overlapping dates is ALREADY Approved, Confirmed, or Checked-in!
    $conflictStmt = $pdo->prepare("
        SELECT ref_code, guest_name, check_in, check_out, status 
        FROM reservations 
        WHERE room_id = ? 
          AND status IN ('Approved', 'Confirmed', 'Checked-in') 
          AND ref_code != ?
          AND check_in < ? 
          AND check_out > ? 
        LIMIT 1
    ");
    $conflictStmt->execute([
        $res['room_id'],
        $refCode,
        $res['check_out'],
        $res['check_in']
    ]);
    $existingApproved = $conflictStmt->fetch();

    if ($existingApproved) {
        jsonResponse([
            'success' => false,
            'error'   => "Cannot approve: Room {$res['room_name']} is already {$existingApproved['status']} and locked for {$existingApproved['guest_name']} ({$existingApproved['ref_code']}) for stay dates {$existingApproved['check_in']} to {$existingApproved['check_out']}. Under the First-Come, First-Served policy, only the first verified reservation secures the room."
        ], 409);
    }

    $balance = (float)$res['balance'];
    $amountPaid = (float)$res['amount_paid'];
    $totalAmount = (float)$res['total_amount'];
    $paymentMethod = strtolower($res['payment_method'] ?? 'cash');
    $collectedAmount = isset($input['amount_collected']) ? (float)$input['amount_collected'] : null;

    if ($paymentMethod === 'cash') {
        // Physical in-person cash settlement at Front Desk (First-Come, First-Served)
        if ($collectedAmount !== null && $collectedAmount >= 0) {
            $amountPaid = $collectedAmount;
            $balance = max(0.0, round($totalAmount - $amountPaid, 2));
            if ($balance <= 0) {
                $paymentStatus = 'Cash Paid in Full at Desk (Verified)';
            } else {
                $paymentStatus = 'Cash Downpayment Collected (Bal: ₱' . number_format($balance, 0) . ')';
            }
        } elseif ($res['payment_term'] === 'downpayment') {
            $amountPaid = round($totalAmount * 0.5, 2);
            $balance = round($totalAmount - $amountPaid, 2);
            $paymentStatus = 'Cash Downpayment Collected at Desk (Bal: ₱' . number_format($balance, 0) . ')';
        } else {
            $amountPaid = $totalAmount;
            $balance = 0.00;
            $paymentStatus = 'Cash Paid in Full at Desk (Verified)';
        }
    } elseif ($res['payment_term'] === 'downpayment' && $balance > 0) {
        $paymentStatus = 'Downpayment Verified (Bal: ₱' . number_format($balance, 0) . ')';
    } else {
        $paymentStatus = 'Fully Paid (Verified by Front Desk)';
        $balance = 0.00;
        $amountPaid = $totalAmount;
    }
    $status = 'Approved';

    $upd = $pdo->prepare("UPDATE reservations SET payment_status = ?, status = ?, amount_paid = ?, balance = ? WHERE ref_code = ?");
    $upd->execute([$paymentStatus, $status, $amountPaid, $balance, $refCode]);

    // Update physical room status to Occupied ONLY if the stay dates include today.
    // For future advance reservations, the room remains Available today for interim stays.
    $todayDate = date('Y-m-d');
    if ($res['check_in'] <= $todayDate && $res['check_out'] > $todayDate) {
        $pdo->prepare("UPDATE rooms SET status = 'Occupied' WHERE id = ?")->execute([$res['room_id']]);
    }

    // Retrieve competing reservations to notify them before status update
    $competingStmt = $pdo->prepare("
        SELECT * FROM reservations 
        WHERE room_id = ? 
          AND status = 'Pending' 
          AND ref_code != ?
          AND check_in < ? 
          AND check_out > ?
    ");
    $competingStmt->execute([
        $res['room_id'],
        $refCode,
        $res['check_out'],
        $res['check_in']
    ]);
    $competingRows = $competingStmt->fetchAll(PDO::FETCH_ASSOC);

    // Auto-decline any other competing reservations for this room that are still in Pending on overlapping dates
    $declineStmt = $pdo->prepare("
        UPDATE reservations 
        SET status = 'Declined', 
            payment_status = 'Declined - Room secured by another guest who paid first (First-Come, First-Served)'
        WHERE room_id = ? 
          AND status = 'Pending' 
          AND ref_code != ?
          AND check_in < ? 
          AND check_out > ?
    ");
    $declineStmt->execute([
        $res['room_id'],
        $refCode,
        $res['check_out'],
        $res['check_in']
    ]);
    $declinedCount = $declineStmt->rowCount();

    $currentUser = getCurrentUser();
    $staffName = $currentUser ? $currentUser['name'] : 'Front Desk Receptionist';
    $paidFmt = number_format($amountPaid, 0);
    $balFmt = number_format($balance, 0);
    $auditMsg = "Front Desk ({$staffName}) approved reservation {$refCode} for {$res['guest_name']} (Status: Approved, Paid: ₱{$paidFmt}, Bal: ₱{$balFmt}).";
    if ($declinedCount > 0) {
        $auditMsg .= " Auto-declined {$declinedCount} competing pending reservation(s).";
    }
    logAuditAction($pdo, $auditMsg, $staffName, 'receptionist');

    // 1. Dispatch Brevo Confirmation Email to the Approved Guest
    $approvedRes = array_merge($res, [
        'status'         => 'Approved',
        'payment_status' => $paymentStatus,
        'amount_paid'    => $amountPaid,
        'balance'        => $balance
    ]);
    $mailRes = BrevoEmailService::sendReservationApproved($approvedRes);
    if ($mailRes['success']) {
        logAuditAction($pdo, "Brevo confirmation email sent to {$res['email']} for approved reservation {$refCode}.", 'Brevo Email Service', 'system');
    } else {
        logAuditAction($pdo, "Brevo confirmation email failed for {$res['email']}: " . ($mailRes['error'] ?? 'Unknown error'), 'Brevo Email Service', 'system');
    }

    // 2. Dispatch Brevo Declined Email to competing guests
    foreach ($competingRows as $comp) {
        BrevoEmailService::sendReservationDeclined(
            $comp,
            "Room {$res['room_name']} was secured by another guest who completed verified payment first under the ISAT U First-Come, First-Served policy."
        );
    }

    $msg = "Reservation {$refCode} for {$res['guest_name']} has been Approved!";
    if ($declinedCount > 0) {
        $msg .= " ({$declinedCount} competing pending reservation(s) declined under First-Come, First-Served policy).";
    }
}

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => $msg,
    'state'   => $state
]);

