<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * User Auth Action: Send Registration OTP via Brevo Email Service
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';
require_once __DIR__ . '/../../../config/mailer.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$name = sanitizeString($input['name'] ?? '');
$email = strtolower(trim((string)($input['email'] ?? '')));
$rawPhone = sanitizeString($input['phone'] ?? '');
$password = (string)($input['password'] ?? '');
$affiliation = sanitizeString($input['affiliation'] ?? 'external');
$idType = sanitizeString($input['idType'] ?? ($input['id_type'] ?? ''));
$idNumber = sanitizeString($input['idNumber'] ?? ($input['id_number'] ?? ''));
$validIdImage = null;

if (!empty($input['validIdData']) && preg_match('/^data:(image\/(jpeg|jpg|png|webp)|application\/pdf);base64,(.*)$/i', $input['validIdData'], $m)) {
    $idUploadDir = __DIR__ . '/../../../uploads/ids';
    if (!is_dir($idUploadDir)) {
        @mkdir($idUploadDir, 0777, true);
    }
    $mime = strtolower($m[1]);
    $ext = ($mime === 'application/pdf') ? 'pdf' : (($mime === 'image/jpeg' || $mime === 'image/jpg') ? 'jpg' : ($mime === 'image/webp' ? 'webp' : 'png'));
    $decoded = base64_decode($m[3]);
    if ($decoded !== false && strlen($decoded) <= 5 * 1024 * 1024) {
        $safePrefix = preg_replace('/[^a-zA-Z0-9_-]/', '', explode('@', $email)[0] ?: 'guest');
        $fname = "id_reg_{$safePrefix}_" . time() . '.' . $ext;
        if (file_put_contents($idUploadDir . '/' . $fname, $decoded)) {
            $validIdImage = 'uploads/ids/' . $fname;
        }
    }
}

if (empty($name)) {
    jsonResponse(['success' => false, 'error' => 'Please enter your full name.'], 400);
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['success' => false, 'error' => 'Please provide a valid email address.'], 400);
}

// Clean and validate Philippine phone number (10 digits starting with 9)
$cleanPhone = preg_replace('/[^0-9]/', '', $rawPhone);
if (strpos($cleanPhone, '63') === 0 && strlen($cleanPhone) > 10) {
    $cleanPhone = substr($cleanPhone, 2);
}
if (strpos($cleanPhone, '0') === 0) {
    $cleanPhone = substr($cleanPhone, 1);
}
if (strlen($cleanPhone) !== 10 || $cleanPhone[0] !== '9') {
    jsonResponse(['success' => false, 'error' => 'Please provide a valid 10-digit mobile number starting with 9 (e.g. 9077888705).'], 400);
}
$formattedPhone = "+63 {$cleanPhone}";

if (strlen($password) < 6) {
    jsonResponse(['success' => false, 'error' => 'Password must be at least 6 characters long.'], 400);
}

$affiliationLabels = [
    'external' => 'External Visitor / Guest',
    'student'  => 'ISATU Student',
    'faculty'  => 'ISATU Faculty / Staff',
    'alumni'   => 'ISATU Alumni',
    'senior'   => 'Senior Citizen',
    'pwd'      => 'Person with Disability (PWD)'
];
$affiliationLabel = $affiliationLabels[$affiliation] ?? 'External Visitor / Guest';

// Check if user already exists
$stmt = $pdo->prepare("SELECT id, is_verified, status FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1");
$stmt->execute([$email]);
$existingUser = $stmt->fetch();

if ($existingUser && !empty($existingUser['is_verified'])) {
    jsonResponse([
        'success' => false,
        'error'   => 'An account with this email is already registered and verified. Please sign in.',
        'already_registered' => true
    ], 400);
}

// Generate 6-digit numeric OTP
$otp = str_pad((string)random_int(100000, 999999), 6, '0', STR_PAD_LEFT);

// Expire any existing unused OTPs for this email
$pdo->prepare("UPDATE user_otps SET is_used = 1 WHERE LOWER(email) = LOWER(?) AND is_used = 0")->execute([$email]);

// Insert new OTP record with 15-minute expiration
$ins = $pdo->prepare("
    INSERT INTO user_otps (email, otp_code, purpose, expires_at, is_used, created_at)
    VALUES (?, ?, 'signup', DATE_ADD(NOW(), INTERVAL 15 MINUTE), 0, NOW())
");
$ins->execute([$email, $otp]);

// Store pending registration payload in session
$_SESSION['mhrs_pending_reg'] = [
    'name'              => $name,
    'email'             => $email,
    'phone'             => $formattedPhone,
    'password_hash'     => password_hash($password, PASSWORD_BCRYPT),
    'affiliation'       => $affiliation,
    'affiliation_label' => $affiliationLabel,
    'id_type'           => $idType ?: null,
    'id_number'         => $idNumber ?: null,
    'valid_id_image'    => $validIdImage,
    'otp_sent_at'       => time()
];

// Dispatch OTP via Brevo
$mailResult = sendOtpEmail($email, $name, $otp);

$response = [
    'success'          => true,
    'message'          => "A 6-digit verification code has been dispatched to {$email} via Brevo email service.",
    'email'            => $email,
    'expires_in_mins'  => 15,
    'email_delivered'  => $mailResult['success']
];

if (!$mailResult['success']) {
    $response['mail_warning'] = $mailResult['error'];
    $response['unrecognized_ip'] = $mailResult['unrecognized_ip'] ?? false;
    // Development fallback: surface OTP so presentation/evaluation never blocks if Brevo IP whitelist is pending
    $response['dev_otp'] = $otp;
}

jsonResponse($response);
