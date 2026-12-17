<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * User Auth Action: Verify OTP Code and Finalize Account Registration
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$email = strtolower(trim((string)($input['email'] ?? '')));
if (empty($email) && !empty($_SESSION['mhrs_pending_reg']['email'])) {
    $email = strtolower(trim($_SESSION['mhrs_pending_reg']['email']));
}
$otp = preg_replace('/[^0-9]/', '', (string)($input['otp_code'] ?? ($input['otp'] ?? '')));

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['success' => false, 'error' => 'Invalid email address.'], 400);
}

if (strlen($otp) !== 6) {
    jsonResponse(['success' => false, 'error' => 'Please enter the complete 6-digit verification code.'], 400);
}

// Check OTP in database
$stmt = $pdo->prepare("
    SELECT * FROM user_otps 
    WHERE LOWER(email) = LOWER(?) 
      AND otp_code = ? 
      AND is_used = 0 
      AND expires_at >= NOW()
    ORDER BY id DESC 
    LIMIT 1
");
$stmt->execute([$email, $otp]);
$otpRecord = $stmt->fetch();

if (!$otpRecord) {
    jsonResponse([
        'success' => false,
        'error'   => 'The verification code is invalid, already used, or expired. Please check your email or request a new code.'
    ], 400);
}

// Mark OTP as used
$pdo->prepare("UPDATE user_otps SET is_used = 1 WHERE id = ?")->execute([$otpRecord['id']]);

// Retrieve pending registration payload
$pending = $_SESSION['mhrs_pending_reg'] ?? [];
$name = $input['name'] ?? ($pending['name'] ?? 'Guest User');
$phone = $input['phone'] ?? ($pending['phone'] ?? '');
$affiliation = $input['affiliation'] ?? ($pending['affiliation'] ?? 'external');
$affiliationLabel = $input['affiliation_label'] ?? ($pending['affiliation_label'] ?? 'External Visitor / Guest');
$idType = $input['idType'] ?? ($input['id_type'] ?? ($pending['id_type'] ?? null));
$idNumber = $input['idNumber'] ?? ($input['id_number'] ?? ($pending['id_number'] ?? null));
$validIdImage = $pending['valid_id_image'] ?? null;

$passwordHash = $pending['password_hash'] ?? null;
if (!$passwordHash && !empty($input['password'])) {
    $passwordHash = password_hash((string)$input['password'], PASSWORD_BCRYPT);
}
if (!$passwordHash) {
    $passwordHash = password_hash('Guest123!', PASSWORD_BCRYPT);
}

// Check if user record already exists
$userStmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1");
$userStmt->execute([$email]);
$user = $userStmt->fetch();

if ($user) {
    $upd = $pdo->prepare("
        UPDATE users 
        SET name = ?, phone = ?, password = ?, affiliation = ?, affiliation_label = ?,
            id_type = COALESCE(?, id_type), id_number = COALESCE(?, id_number), valid_id_image = COALESCE(?, valid_id_image),
            is_verified = 1, status = 'Active', updated_at = NOW()
        WHERE id = ?
    ");
    $upd->execute([$name, $phone, $passwordHash, $affiliation, $affiliationLabel, $idType, $idNumber, $validIdImage, $user['id']]);
    $userId = $user['id'];
} else {
    $ins = $pdo->prepare("
        INSERT INTO users (name, email, phone, password, affiliation, affiliation_label, id_type, id_number, valid_id_image, is_verified, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'Active', NOW())
    ");
    $ins->execute([$name, $email, $phone, $passwordHash, $affiliation, $affiliationLabel, $idType, $idNumber, $validIdImage]);
    $userId = $pdo->lastInsertId();
}

// Fetch finalized user
$fetchStmt = $pdo->prepare("SELECT * FROM users WHERE id = ? LIMIT 1");
$fetchStmt->execute([$userId]);
$finalUser = $fetchStmt->fetch();

// Sign user into guest session
loginGuestUser($finalUser);
unset($_SESSION['mhrs_pending_reg']);

// Log audit action
try {
    logAuditAction(
        $pdo,
        "Guest account {$finalUser['name']} ({$finalUser['email']}) successfully verified email with Brevo OTP and registered.",
        "{$finalUser['name']} (Guest)",
        'auth'
    );
} catch (Throwable $e) {}

jsonResponse([
    'success' => true,
    'message' => "Welcome to ISAT U Mini Hotel, {$finalUser['name']}! Your account is verified.",
    'user'    => getGuestUser()
]);
