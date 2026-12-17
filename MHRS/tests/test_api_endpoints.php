<?php
/**
 * End-to-end HTTP API Test for User Auth & Strict Booking Trap
 */
$baseUrl = 'http://localhost/mhrs/api/index.php';
$cookieFile = __DIR__ . '/test_cookie.txt';
if (file_exists($cookieFile)) unlink($cookieFile);

function httpPost($url, $data, $cookieFile = null) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json',
        'Accept: application/json'
    ]);
    if ($cookieFile) {
        curl_setopt($ch, CURLOPT_COOKIEJAR, $cookieFile);
        curl_setopt($ch, CURLOPT_COOKIEFILE, $cookieFile);
    }
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return ['code' => $httpCode, 'data' => json_decode($response, true), 'raw' => $response];
}

echo "=== ISAT U MHRS E2E HTTP Endpoint Verification ===\n\n";

// 1. Try to create reservation WITHOUT session -> MUST FAIL WITH HTTP 401
echo "[Step 1] Attempt unauthenticated reservation booking via HTTP POST...\n";
$unauthRes = httpPost($baseUrl . '?endpoint=reservations', [
    'guestName' => 'Anonymous Intruder',
    'email' => 'anon@test.com',
    'phone' => '+639170000000',
    'roomId' => 'rm-101',
    'checkIn' => '2026-12-10',
    'checkOut' => '2026-12-12',
    'guestsCount' => 1,
    'paymentMethod' => 'cash'
], $cookieFile);

echo "  HTTP Code: {$unauthRes['code']}\n";
echo "  Response require_auth: " . (($unauthRes['data']['require_auth'] ?? false) ? 'YES' : 'NO') . "\n";
echo "  Response Error: " . ($unauthRes['data']['error'] ?? 'None') . "\n";
if ($unauthRes['code'] === 401 && !empty($unauthRes['data']['require_auth'])) {
    echo "  -> SUCCESS: Unauthenticated bookings are strictly blocked with 401 require_auth!\n\n";
} else {
    echo "  -> FAILURE: Unauthenticated bookings were not blocked properly.\n";
    exit(1);
}

// 2. Register new guest with Brevo OTP
$testEmail = 'mhrs.guest.' . time() . '@isatu.edu.ph';
$testPass = 'PanelsPass2026!';
echo "[Step 2] Sending Brevo OTP registration for {$testEmail}...\n";
$sendOtpRes = httpPost($baseUrl . '?endpoint=user-auth&action=send-otp', [
    'name' => 'Engr. Evaluator Guest',
    'email' => $testEmail,
    'phone' => '+639209876543',
    'affiliation' => 'faculty',
    'password' => $testPass
], $cookieFile);

echo "  HTTP Code: {$sendOtpRes['code']}\n";
echo "  Success: " . ($sendOtpRes['data']['success'] ? 'YES' : 'NO') . "\n";
$devOtp = $sendOtpRes['data']['dev_otp'] ?? null;
echo "  Dispatched OTP: {$devOtp}\n\n";

if (!$devOtp) {
    // Read from DB directly
    require_once __DIR__ . '/../config/db.php';
    $pdo = getDatabaseConnection();
    $stmt = $pdo->prepare("SELECT otp_code FROM user_otps WHERE email = ? AND is_used = 0 ORDER BY id DESC LIMIT 1");
    $stmt->execute([$testEmail]);
    $devOtp = $stmt->fetchColumn();
    echo "  Retrieved OTP from user_otps table: {$devOtp}\n\n";
}

// 3. Verify OTP code
echo "[Step 3] Verifying 6-digit OTP code...\n";
$verifyRes = httpPost($baseUrl . '?endpoint=user-auth&action=verify-otp', [
    'email' => $testEmail,
    'otp' => $devOtp
], $cookieFile);

echo "  HTTP Code: {$verifyRes['code']}\n";
echo "  Success: " . ($verifyRes['data']['success'] ? 'YES' : 'NO') . "\n";
echo "  Active Guest User: " . ($verifyRes['data']['user']['name'] ?? 'None') . "\n";
if ($verifyRes['code'] === 200 && ($verifyRes['data']['success'] ?? false)) {
    echo "  -> SUCCESS: Guest account verified & activated!\n\n";
} else {
    echo "  -> FAILURE: OTP verification failed.\n";
    exit(1);
}

// 4. Create reservation WITH active guest session cookie -> MUST SUCCEED
echo "[Step 4] Submitting room reservation with active guest session cookie...\n";
$authBooking = httpPost($baseUrl . '?endpoint=reservations', [
    'guestName' => 'Engr. Evaluator Guest',
    'email' => $testEmail,
    'phone' => '+639209876543',
    'affiliation' => 'faculty',
    'affiliationLabel' => 'ISATU Faculty / Staff',
    'roomId' => 'rm-102',
    'roomName' => 'Mini Hotel Deluxe Room 2',
    'checkIn' => '2026-12-15',
    'checkOut' => '2026-12-17',
    'guestsCount' => 2,
    'kidsCount' => 0,
    'paymentTerm' => 'full',
    'paymentMethod' => 'cash',
    'gcashRef' => 'CASH-AT-DESK',
    'baseRatePerNight' => 1500,
    'discountPercent' => 20,
    'totalAmount' => 2400
], $cookieFile);

echo "  HTTP Code: {$authBooking['code']}\n";
echo "  Success: " . ($authBooking['data']['success'] ? 'YES' : 'NO') . "\n";
$bookingRef = $authBooking['data']['reservation']['refCode'] ?? null;
echo "  Created Ref Code: {$bookingRef}\n";
$bookedUserId = $authBooking['data']['reservation']['userId'] ?? null;
echo "  Linked user_id: {$bookedUserId}\n\n";

if ($authBooking['code'] === 200 && !empty($bookingRef) && !empty($bookedUserId)) {
    echo "  -> SUCCESS: Authenticated reservation created and tied to user_id!\n\n";
} else {
    echo "  -> FAILURE: Authenticated reservation creation failed.\n";
    echo "  Response: " . json_encode($authBooking['data']) . "\n";
    exit(1);
}

// Clean up
require_once __DIR__ . '/../config/db.php';
$pdo = getDatabaseConnection();
$pdo->prepare("DELETE FROM reservations WHERE email = ?")->execute([$testEmail]);
$pdo->prepare("DELETE FROM user_otps WHERE email = ?")->execute([$testEmail]);
$pdo->prepare("DELETE FROM users WHERE email = ?")->execute([$testEmail]);
if (file_exists($cookieFile)) unlink($cookieFile);

echo "=== ALL HTTP ENDPOINT TESTS PASSED SUCCESSFULLY! ===\n";
