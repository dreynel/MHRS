<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * User Auth Action: Resend Verification Code via Brevo
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';
require_once __DIR__ . '/../../../config/mailer.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$email = strtolower(trim((string)($input['email'] ?? '')));

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['success' => false, 'error' => 'Valid email address required.'], 400);
}

// Rate limiting: check last sent OTP
$checkStmt = $pdo->prepare("SELECT created_at FROM user_otps WHERE LOWER(email) = LOWER(?) ORDER BY id DESC LIMIT 1");
$checkStmt->execute([$email]);
$lastSent = $checkStmt->fetchColumn();

if ($lastSent) {
    $secondsAgo = time() - strtotime($lastSent);
    if ($secondsAgo < 30) {
        $wait = 30 - $secondsAgo;
        jsonResponse([
            'success' => false,
            'error'   => "Please wait {$wait} second(s) before requesting another verification code."
        ], 429);
    }
}

// Invalidate previous OTPs
$pdo->prepare("UPDATE user_otps SET is_used = 1 WHERE LOWER(email) = LOWER(?) AND is_used = 0")->execute([$email]);

// Generate fresh 6-digit OTP
$otp = str_pad((string)random_int(100000, 999999), 6, '0', STR_PAD_LEFT);
$pdo->prepare("
    INSERT INTO user_otps (email, otp_code, purpose, expires_at, is_used, created_at)
    VALUES (?, ?, 'signup', DATE_ADD(NOW(), INTERVAL 15 MINUTE), 0, NOW())
")->execute([$email, $otp]);

$name = 'Guest';
$pending = $_SESSION['mhrs_pending_reg'] ?? [];
if (!empty($pending['name']) && $pending['email'] === $email) {
    $name = $pending['name'];
} else {
    $uStmt = $pdo->prepare("SELECT name FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1");
    $uStmt->execute([$email]);
    $uName = $uStmt->fetchColumn();
    if ($uName) $name = $uName;
}

$mailResult = sendOtpEmail($email, $name, $otp);

$response = [
    'success'         => true,
    'message'         => "A new verification code has been dispatched to {$email} via Brevo.",
    'email'           => $email,
    'email_delivered' => $mailResult['success']
];

if (!$mailResult['success']) {
    $response['mail_warning'] = $mailResult['error'];
    $response['dev_otp'] = $otp;
}

jsonResponse($response);
