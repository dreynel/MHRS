<?php
/**
 * MHRS Native PHP Action - Create Guest Online Reservation or Front Desk Walk-In Booking
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$guestName = sanitizeString($input['guestName'] ?? '');
$email = sanitizeString($input['email'] ?? 'guest@isatu.edu.ph');
$phone = sanitizeString($input['phone'] ?? '');

// Standardize Philippine mobile phone input (+63 embedded prefix, 10-digit national number)
$rawPhone = preg_replace('/[^0-9]/', '', (string)($input['phone'] ?? ''));
if (str_starts_with($rawPhone, '63') && strlen($rawPhone) > 10) {
    $rawPhone = substr($rawPhone, 2);
}
if (str_starts_with($rawPhone, '0')) {
    $rawPhone = substr($rawPhone, 1);
}
if (strlen($rawPhone) === 10 && str_starts_with($rawPhone, '9')) {
    $phone = '+63 ' . substr($rawPhone, 0, 3) . ' ' . substr($rawPhone, 3, 3) . ' ' . substr($rawPhone, 6);
} else {
    $phone = sanitizeString($input['phone'] ?? '');
}

$affiliation = sanitizeString($input['affiliation'] ?? 'external');
$roomId = sanitizeString($input['roomId'] ?? '');
$checkIn = sanitizeString($input['checkIn'] ?? '');
$checkOut = sanitizeString($input['checkOut'] ?? '');
$guestsCount = max(1, (int)($input['guestsCount'] ?? 1));
$kidsCount = max(0, (int)($input['kidsCount'] ?? ($input['kids_count'] ?? 0)));
$paymentTerm = sanitizeString($input['paymentTerm'] ?? 'full');
$rawPaymentMethod = strtolower(sanitizeString($input['paymentMethod'] ?? 'ewallet'));
if (in_array($rawPaymentMethod, ['cash', 'cashier', 'onsite', 'on-site'], true)) {
    $paymentMethod = 'cashier';
} else {
    $paymentMethod = 'ewallet';
}
$gcashRef = sanitizeString($input['gcashRef'] ?? '-');
$isWalkIn = !empty($input['isWalkIn']);
$immediateCheckIn = !empty($input['immediateCheckIn']);
$idType = sanitizeString($input['idType'] ?? ($input['id_type'] ?? ''));
$idNumber = sanitizeString($input['idNumber'] ?? ($input['id_number'] ?? ''));
$policyAccepted = !empty($input['policyAccepted']) || !empty($input['policy_accepted']);

$isStaff = isStaffAuthenticated();
$isGuest = isGuestAuthenticated();

// STRICT POLICY: Only authenticated users can book online
if (!$isWalkIn && !$isGuest && !$isStaff) {
    jsonResponse([
        'success'      => false,
        'require_auth' => true,
        'error'        => 'Strict Reservation Policy: Only authenticated and verified users can book a room. Please sign in or create an account.'
    ], 401);
}

$userId = null;
$existingUserValidId = '';
if ($isGuest) {
    $guestUser = getGuestUser();
    $userId = $guestUser['id'] ?? null;
    if (empty($guestName) && !empty($guestUser['name'])) {
        $guestName = $guestUser['name'];
    }
    if (empty($email) && !empty($guestUser['email'])) {
        $email = $guestUser['email'];
    }
    if (empty($phone) && !empty($guestUser['phone'])) {
        $phone = $guestUser['phone'];
    }
    if (empty($idType) && !empty($guestUser['idType'])) {
        $idType = $guestUser['idType'];
    }
    if (empty($idNumber) && !empty($guestUser['idNumber'])) {
        $idNumber = $guestUser['idNumber'];
    }
    if (!empty($guestUser['validIdImage'])) {
        $existingUserValidId = $guestUser['validIdImage'];
    } elseif ($userId) {
        try {
            $uStmt = $pdo->prepare("SELECT id_type, id_number, valid_id_image FROM users WHERE id = ? LIMIT 1");
            $uStmt->execute([$userId]);
            $uRow = $uStmt->fetch();
            if ($uRow) {
                if (empty($idType) && !empty($uRow['id_type'])) $idType = $uRow['id_type'];
                if (empty($idNumber) && !empty($uRow['id_number'])) $idNumber = $uRow['id_number'];
                if (!empty($uRow['valid_id_image'])) $existingUserValidId = $uRow['valid_id_image'];
            }
        } catch (Throwable $ignore) {}
    }
}

// Enforce Reservation Policy acceptance on online bookings
if (!$isWalkIn && !$policyAccepted) {
    jsonResponse([
        'success' => false,
        'error'   => 'Please review and accept the Reservation Policy before confirming your booking.'
    ], 400);
}

if (empty($guestName) || empty($phone) || empty($roomId) || empty($checkIn) || empty($checkOut)) {
    jsonResponse(['success' => false, 'error' => 'Please complete all required guest and booking fields.'], 400);
}

if (strlen($rawPhone) !== 10 || !str_starts_with($rawPhone, '9')) {
    jsonResponse(['success' => false, 'error' => 'Please provide a valid 10-digit mobile number starting with 9 (e.g. 9077888705).'], 400);
}

// Fetch room from MySQL 8.0
$roomStmt = $pdo->prepare("SELECT * FROM rooms WHERE id = ? LIMIT 1");
$roomStmt->execute([$roomId]);
$room = $roomStmt->fetch();

if (!$room) {
    jsonResponse(['success' => false, 'error' => 'Selected room unit does not exist.'], 404);
}

// Calculate nights
$d1 = strtotime($checkIn);
$d2 = strtotime($checkOut);
$nights = max(1, (int)ceil(($d2 - $d1) / 86400));

// Fetch institutional discounts from MySQL 8.0 (supports both percent and fixed amount)
$discStmt = $pdo->query("SELECT * FROM discount_settings");
$discountConfigs = [
    'faculty' => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0],
    'student' => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0],
    'alumni'  => ['type' => 'percent', 'percent' => 10.0, 'amount' => 0.0],
    'partner' => ['type' => 'percent', 'percent' => 10.0, 'amount' => 0.0],
    'senior'  => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0],
    'pwd'     => ['type' => 'percent', 'percent' => 20.0, 'amount' => 0.0]
];
foreach ($discStmt->fetchAll() as $dRow) {
    $discountConfigs[$dRow['affiliation_key']] = [
        'type'    => $dRow['discount_type'] ?? 'percent',
        'percent' => (float)($dRow['discount_percent'] ?? 0),
        'amount'  => (float)($dRow['discount_amount'] ?? 0)
    ];
}

$baseRatePerNight = (float)$room['price_per_night'];
$baseTotal = $baseRatePerNight * $nights;
$discountType = 'percent';
$discountPercent = 0.0;
$discountAmount = 0.0;
if (isset($discountConfigs[$affiliation])) {
    $dCfg = $discountConfigs[$affiliation];
    $discountType = $dCfg['type'];
    if ($discountType === 'fixed') {
        $discountAmount = min($baseTotal, max(0.0, (float)$dCfg['amount']));
        $discountPercent = $baseTotal > 0 ? round(($discountAmount / $baseTotal) * 100.0, 2) : 0.0;
    } else {
        $discountPercent = (float)$dCfg['percent'];
        $discountAmount = round(($baseTotal * $discountPercent) / 100.0, 2);
    }
}
$totalAmount = max(0.0, round($baseTotal - $discountAmount, 2));

$depositRate = ($paymentTerm === 'downpayment') ? 0.5 : 1.0;
$amountPaid = round($totalAmount * $depositRate, 2);
$balance = round($totalAmount - $amountPaid, 2);

// Generate Reference Code
$refCode = sanitizeString($input['refCode'] ?? '');
if (empty($refCode)) {
    $refCode = 'ISATU-MH-' . date('Y') . '-' . random_int(1000, 9999);
}

$affiliationLabels = [
    'student'  => 'ISATU Student',
    'faculty'  => 'ISATU Faculty / Staff',
    'alumni'   => 'ISATU Alumni',
    'partner'  => 'LGU / Partner Agency',
    'senior'   => 'Senior Citizen',
    'pwd'      => 'Person with Disability (PWD)',
    'external' => $isWalkIn ? 'Walk-in Visitor' : 'External Visitor / Guest'
];
$affiliationLabel = $input['affiliationLabel'] ?? ($affiliationLabels[$affiliation] ?? 'External Visitor / Guest');

$termLabel = ($paymentTerm === 'downpayment') ? 'Downpayment (50%)' : ($isWalkIn ? 'Full Payment' : 'Full Payment (100%)');

// Maintenance status & scheduled maintenance date-range validation
if (isset($room['status']) && strtolower(trim($room['status'])) === 'maintenance') {
    jsonResponse([
        'success' => false,
        'error'   => "Room {$room['name']} is currently under maintenance and temporarily unavailable for reservation."
    ], 400);
}

try {
    $maintStmt = $pdo->prepare("
        SELECT id, start_date, end_date, reason, status
        FROM room_maintenance
        WHERE room_id = ?
          AND status IN ('Scheduled', 'In Progress')
          AND start_date < ?
          AND end_date >= ?
        LIMIT 1
    ");
    $maintStmt->execute([$roomId, $checkOut, $checkIn]);
    $maintConflict = $maintStmt->fetch();
    if ($maintConflict) {
        jsonResponse([
            'success' => false,
            'error'   => "Room {$room['name']} is scheduled for maintenance ({$maintConflict['start_date']} to {$maintConflict['end_date']}: {$maintConflict['reason']}) and cannot be booked during these dates."
        ], 409);
    }
} catch (Throwable $ignore) {}

// Overlap validation:
// Check if the room has an ALREADY APPROVED, CONFIRMED, or CHECKED-IN reservation on overlapping dates.
// (Overlapping Pending bookings ARE allowed under First-Come, First-Served policy!)
$conflictStmt = $pdo->prepare("
    SELECT ref_code, guest_name, check_in, check_out, status 
    FROM reservations 
    WHERE room_id = ? 
      AND status IN ('Approved', 'Confirmed', 'Checked-in') 
      AND check_in < ? 
      AND check_out > ? 
    LIMIT 1
");
$conflictStmt->execute([$roomId, $checkOut, $checkIn]);
$approvedConflict = $conflictStmt->fetch();

if ($approvedConflict) {
    jsonResponse([
        'success' => false,
        'error'   => "Room {$room['name']} is already reserved/occupied by another guest ({$approvedConflict['check_in']} to {$approvedConflict['check_out']}). Please select another date or room unit."
    ], 409);
}

if ($isWalkIn) {
    $amountPaid = $immediateCheckIn ? $totalAmount : round($totalAmount * $depositRate, 2);
    $balance = round($totalAmount - $amountPaid, 2);
    $paymentStatus = $immediateCheckIn ? 'Fully Paid at Front Desk' : "{$termLabel} - Collected at Desk";
    $status = 'Approved';
} else {
    // Online customer reservations strictly enter Pending status.
    // Multiple overlapping reservations in Pending are ALLOWED under the First-Come, First-Served policy!
    $status = 'Pending';
    if ($paymentMethod === 'cashier') {
        $amountPaid = 0.00;
        $balance = $totalAmount;
        $paymentStatus = 'On-site Payment (Cashier) - Pay at Hotel';
    } else {
        $paymentStatus = "{$termLabel} (E-Wallet) - Pending Receptionist Approval";
    }
}

$createdAt = date('Y-m-d');

// Process Receipt Attachment (Proof of Payment)
$receiptImage = null;

// Case 1: Uploaded via multipart/form-data ($_FILES)
$uploadedFile = $_FILES['receipt'] ?? ($_FILES['receipt_file'] ?? ($_FILES['receiptFile'] ?? null));
if ($uploadedFile && !empty($uploadedFile['tmp_name']) && $uploadedFile['error'] === UPLOAD_ERR_OK) {
    $uploadDir = __DIR__ . '/../../../uploads/receipts';
    if (!is_dir($uploadDir)) {
        @mkdir($uploadDir, 0777, true);
    }
    $origName = $uploadedFile['name'];
    $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
    $allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'pdf'];
    if (in_array($ext, $allowedExts, true)) {
        $safeRef = preg_replace('/[^a-zA-Z0-9_-]/', '', $refCode);
        $newFilename = "receipt_{$safeRef}_" . time() . '.' . $ext;
        $destPath = $uploadDir . '/' . $newFilename;
        if (move_uploaded_file($uploadedFile['tmp_name'], $destPath)) {
            $receiptImage = 'uploads/receipts/' . $newFilename;
        }
    }
}

// Case 2: Base64 data string (JSON upload)
if (!$receiptImage && !empty($input['receiptData'])) {
    $dataStr = $input['receiptData'];
    if (preg_match('/^data:(image\/(jpeg|png|webp)|application\/pdf);base64,(.*)$/i', $dataStr, $matches)) {
        $uploadDir = __DIR__ . '/../../../uploads/receipts';
        if (!is_dir($uploadDir)) {
            @mkdir($uploadDir, 0777, true);
        }
        $mime = strtolower($matches[1]);
        $ext = ($mime === 'application/pdf') ? 'pdf' : ($mime === 'image/jpeg' ? 'jpg' : ($mime === 'image/webp' ? 'webp' : 'png'));
        $safeRef = preg_replace('/[^a-zA-Z0-9_-]/', '', $refCode);
        $newFilename = "receipt_{$safeRef}_" . time() . '.' . $ext;
        $destPath = $uploadDir . '/' . $newFilename;
        $decodedData = base64_decode($matches[3]);
        if ($decodedData !== false && file_put_contents($destPath, $decodedData)) {
            $receiptImage = 'uploads/receipts/' . $newFilename;
        }
    }
}

// Case 3: Direct relative path if already uploaded
if (!$receiptImage && !empty($input['receiptImage'])) {
    $potentialPath = sanitizeString($input['receiptImage']);
    if (str_starts_with($potentialPath, 'uploads/receipts/')) {
        $receiptImage = $potentialPath;
    }
}

// Enforce E-Wallet proof of payment (receipt image or reference number) for online bookings
if (!$isWalkIn && $paymentMethod === 'ewallet') {
    $cleanRef = trim($gcashRef);
    $hasRef = ($cleanRef !== '' && $cleanRef !== '-' && strlen($cleanRef) >= 4);
    if (empty($receiptImage) && !$hasRef) {
        jsonResponse([
            'success' => false,
            'error'   => 'E-Wallet Payment Verification Required: Please upload your proof of payment receipt or provide a valid E-Wallet reference number.'
        ], 400);
    }
}

// Process Customer Valid ID Attachment (Proof of Identity)
$validIdImage = $existingUserValidId ?: null;

// Case 1: Uploaded via multipart/form-data ($_FILES)
$uploadedIdFile = $_FILES['validId'] ?? ($_FILES['valid_id'] ?? ($_FILES['validIdFile'] ?? null));
if ($uploadedIdFile && !empty($uploadedIdFile['tmp_name']) && $uploadedIdFile['error'] === UPLOAD_ERR_OK) {
    $idUploadDir = __DIR__ . '/../../../uploads/ids';
    if (!is_dir($idUploadDir)) {
        @mkdir($idUploadDir, 0777, true);
    }
    $ext = strtolower(pathinfo($uploadedIdFile['name'], PATHINFO_EXTENSION));
    $allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'pdf'];
    if (in_array($ext, $allowedExts, true)) {
        $safeRef = preg_replace('/[^a-zA-Z0-9_-]/', '', $refCode);
        $newIdFilename = "id_{$safeRef}_" . time() . '.' . $ext;
        if (move_uploaded_file($uploadedIdFile['tmp_name'], $idUploadDir . '/' . $newIdFilename)) {
            $validIdImage = 'uploads/ids/' . $newIdFilename;
        }
    }
}

// Case 2: Base64 data string (JSON upload)
if (!empty($input['validIdData'])) {
    $idDataStr = $input['validIdData'];
    if (preg_match('/^data:(image\/(jpeg|jpg|png|webp)|application\/pdf);base64,(.*)$/i', $idDataStr, $idMatches)) {
        $idUploadDir = __DIR__ . '/../../../uploads/ids';
        if (!is_dir($idUploadDir)) {
            @mkdir($idUploadDir, 0777, true);
        }
        $mime = strtolower($idMatches[1]);
        $ext = ($mime === 'application/pdf') ? 'pdf' : (($mime === 'image/jpeg' || $mime === 'image/jpg') ? 'jpg' : ($mime === 'image/webp' ? 'webp' : 'png'));
        $safeRef = preg_replace('/[^a-zA-Z0-9_-]/', '', $refCode);
        $newIdFilename = "id_{$safeRef}_" . time() . '.' . $ext;
        $decodedId = base64_decode($idMatches[3]);
        if ($decodedId !== false && file_put_contents($idUploadDir . '/' . $newIdFilename, $decodedId)) {
            $validIdImage = 'uploads/ids/' . $newIdFilename;
        }
    }
}

// Case 3: Direct relative path if already uploaded
if (!$validIdImage && !empty($input['validIdImage'])) {
    $potentialIdPath = sanitizeString($input['validIdImage']);
    if (str_starts_with($potentialIdPath, 'uploads/ids/')) {
        $validIdImage = $potentialIdPath;
    }
}

// Require valid ID upload for online customer bookings
if (!$isWalkIn && empty($validIdImage)) {
    jsonResponse([
        'success' => false,
        'error'   => 'Customer Identification Required: Please upload a valid ID or proof of identity before submitting your reservation.'
    ], 400);
}

// Automatically save/sync customer's details & ID into the users profile
try {
    if ($userId) {
        $syncUser = $pdo->prepare("
            UPDATE users
            SET name = ?, phone = ?, affiliation = ?, affiliation_label = ?,
                id_type = COALESCE(NULLIF(?, ''), id_type),
                id_number = COALESCE(NULLIF(?, ''), id_number),
                valid_id_image = COALESCE(NULLIF(?, ''), valid_id_image)
            WHERE id = ?
        ");
        $syncUser->execute([$guestName, $phone, $affiliation, $affiliationLabel, $idType, $idNumber, $validIdImage, $userId]);
        $_SESSION['mhrs_guest_name'] = $guestName;
        $_SESSION['mhrs_guest_phone'] = $phone;
        $_SESSION['mhrs_guest_affiliation'] = $affiliation;
        $_SESSION['mhrs_guest_affiliation_label'] = $affiliationLabel;
        if (!empty($idType)) $_SESSION['mhrs_guest_id_type'] = $idType;
        if (!empty($idNumber)) $_SESSION['mhrs_guest_id_number'] = $idNumber;
        if (!empty($validIdImage)) $_SESSION['mhrs_guest_valid_id_image'] = $validIdImage;
    } elseif (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL)) {
        // Automatically add customer record if not yet in users table
        $findUser = $pdo->prepare("SELECT id FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1");
        $findUser->execute([$email]);
        $foundUser = $findUser->fetch();
        if ($foundUser) {
            $userId = (int)$foundUser['id'];
            $pdo->prepare("
                UPDATE users
                SET name = ?, phone = ?, affiliation = ?, affiliation_label = ?,
                    id_type = COALESCE(NULLIF(?, ''), id_type),
                    id_number = COALESCE(NULLIF(?, ''), id_number),
                    valid_id_image = COALESCE(NULLIF(?, ''), valid_id_image)
                WHERE id = ?
            ")->execute([$guestName, $phone, $affiliation, $affiliationLabel, $idType, $idNumber, $validIdImage, $userId]);
        } else {
            $autoPass = password_hash(bin2hex(random_bytes(8)), PASSWORD_BCRYPT);
            $insUser = $pdo->prepare("
                INSERT INTO users (name, email, phone, password, affiliation, affiliation_label, id_type, id_number, valid_id_image, is_verified, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'Active')
            ");
            $insUser->execute([$guestName, $email, $phone, $autoPass, $affiliation, $affiliationLabel, $idType ?: null, $idNumber ?: null, $validIdImage ?: null]);
            $userId = (int)$pdo->lastInsertId();
        }
    }
} catch (Throwable $ignore) {}

$policyAcceptedFlag = ($policyAccepted || $isWalkIn) ? 1 : 0;
$policyAcceptedAt = $policyAcceptedFlag ? date('Y-m-d H:i:s') : null;

$insertStmt = $pdo->prepare("
    INSERT INTO reservations (
        user_id, ref_code, guest_name, email, phone, affiliation, affiliation_label,
        room_id, room_name, check_in, check_out, guests_count, kids_count, total_nights,
        base_rate_per_night, discount_percent, discount_type, discount_amount, total_amount, payment_term,
        amount_paid, balance, payment_method, gcash_ref, receipt_image,
        id_type, id_number, valid_id_image, id_verified, policy_accepted, policy_accepted_at,
        payment_status, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");
$insertStmt->execute([
    $userId,
    $refCode,
    $guestName,
    $email,
    $phone,
    $affiliation,
    $affiliationLabel,
    $roomId,
    $room['name'],
    $checkIn,
    $checkOut,
    $guestsCount,
    $kidsCount,
    $nights,
    $baseRatePerNight,
    $discountPercent,
    $discountType,
    $discountAmount,
    $totalAmount,
    $paymentTerm,
    $amountPaid,
    $balance,
    $paymentMethod,
    $gcashRef ?: '-',
    $receiptImage,
    $idType ?: null,
    $idNumber ?: null,
    $validIdImage ?: null,
    0,
    $policyAcceptedFlag,
    $policyAcceptedAt,
    $paymentStatus,
    $status,
    $createdAt
]);

if ($isWalkIn && $immediateCheckIn) {
    $updRoom = $pdo->prepare("UPDATE rooms SET status = 'Occupied' WHERE id = ?");
    $updRoom->execute([$roomId]);
}

$formattedAmount = number_format($amountPaid, 0);
if ($isWalkIn) {
    logAuditAction(
        $pdo,
        "Walk-in guest registered: {$guestName} in {$room['name']} ({$refCode}). {$termLabel}, Collected ₱{$formattedAmount}. Status: {$status}",
        null,
        'receptionist'
    );
} else {
    logAuditAction(
        $pdo,
        "Guest {$guestName} created reservation {$refCode} for {$room['name']} ({$termLabel}, Deposited ₱{$formattedAmount})",
        'Guest Web Portal',
        'guest'
    );
}

$newRowStmt = $pdo->prepare("SELECT * FROM reservations WHERE ref_code = ? LIMIT 1");
$newRowStmt->execute([$refCode]);
$savedRes = formatReservationRow($newRowStmt->fetch());

$state = getFullSystemState($pdo);
jsonResponse([
    'success'     => true,
    'message'     => $isWalkIn ? "Walk-in guest registered successfully! Ref: {$refCode}" : 'Booking submitted successfully! Awaiting Front Desk verification and approval.',
    'reservation' => $savedRes,
    'state'       => $state
]);

