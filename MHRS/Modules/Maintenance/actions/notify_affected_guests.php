<?php
/**
 * MHRS Native PHP Action - Notify Affected Guest(s) About Room Maintenance / Issue
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';
require_once __DIR__ . '/../../Notifications/BrevoEmailService.php';

requireStaffAuth();

$pdo = getDatabaseConnection();
$input = getJsonInput();

$refCode = sanitizeString($input['refCode'] ?? '');
$customMessage = trim((string)($input['message'] ?? ''));
$reason = sanitizeString($input['reason'] ?? 'Unexpected room maintenance');

if (empty($refCode)) {
    jsonResponse(['success' => false, 'error' => 'Reservation reference code is required.'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM reservations WHERE ref_code = ? LIMIT 1");
$stmt->execute([$refCode]);
$res = $stmt->fetch();
if (!$res) {
    jsonResponse(['success' => false, 'error' => "Reservation '{$refCode}' not found."], 404);
}

$guestName = $res['guest_name'];
$guestEmail = $res['email'];
$roomName = $res['room_name'];
$checkIn = $res['check_in'];
$checkOut = $res['check_out'];

$bodyText = !empty($customMessage)
    ? nl2br(htmlspecialchars($customMessage, ENT_QUOTES, 'UTF-8'))
    : "We are writing regarding your upcoming reservation <strong>{$refCode}</strong> for <strong>{$roomName}</strong> ({$checkIn} to {$checkOut}). Due to an unexpected room issue (<strong>" . htmlspecialchars($reason, ENT_QUOTES, 'UTF-8') . "</strong>), our Front Desk team would like to assist you with a room reassignment or schedule adjustment. Please contact us at (033) 361-2134 or reply to this email at your earliest convenience.";

$htmlContent = "
<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden;'>
  <div style='background: #0b3d91; color: #ffffff; padding: 18px 24px;'>
    <h2 style='margin: 0; font-size: 18px;'>ISAT U Dumangas Mini Hotel — Important Room Advisory</h2>
  </div>
  <div style='padding: 24px; color: #1f2937; font-size: 14px; line-height: 1.6;'>
    <p>Dear <strong>" . htmlspecialchars($guestName, ENT_QUOTES, 'UTF-8') . "</strong>,</p>
    <p>{$bodyText}</p>
    <div style='background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 14px; margin: 16px 0;'>
      <div><strong>Reference Code:</strong> {$refCode}</div>
      <div><strong>Reserved Room:</strong> " . htmlspecialchars($roomName, ENT_QUOTES, 'UTF-8') . "</div>
      <div><strong>Stay Dates:</strong> {$checkIn} to {$checkOut}</div>
    </div>
    <p style='margin-bottom: 0;'>We sincerely apologize for the inconvenience and appreciate your understanding.<br><strong>ISAT U Dumangas Campus Mini Hotel Front Desk</strong></p>
  </div>
</div>
";

$mailResult = BrevoEmailService::sendEmail(
    $guestEmail,
    $guestName,
    "Important Advisory for Your Reservation ({$refCode}) - ISAT U Mini Hotel",
    $htmlContent
);

$currentUser = getCurrentUser();
$actor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Front Desk Staff';

logAuditAction(
    $pdo,
    "Sent room issue advisory email to {$guestName} ({$guestEmail}) for reservation {$refCode}. Delivery: " . ($mailResult['success'] ? 'Sent' : 'Queued/Fallback'),
    $actor,
    'housekeeping'
);

jsonResponse([
    'success'       => true,
    'emailSent'     => !empty($mailResult['success']),
    'mailDetails'   => $mailResult,
    'message'       => !empty($mailResult['success'])
        ? "Advisory email successfully sent to {$guestName} ({$guestEmail})."
        : "Advisory logged for {$guestName}. (Email relay note: " . ($mailResult['error'] ?? 'Check Brevo credentials') . ")"
]);
