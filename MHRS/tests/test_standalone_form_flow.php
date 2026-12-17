<?php
/**
 * Test standalone form POST flow across login.php and signup.php
 */
require_once __DIR__ . '/../config/db.php';
$pdo = getDatabaseConnection();

$cookieFile = __DIR__ . '/standalone_cookie.txt';
if (file_exists($cookieFile)) unlink($cookieFile);

function curlRequest($url, $postFields = null, $cookieFile = null) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, false);
    if ($postFields !== null) {
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($postFields));
    }
    if ($cookieFile) {
        curl_setopt($ch, CURLOPT_COOKIEJAR, $cookieFile);
        curl_setopt($ch, CURLOPT_COOKIEFILE, $cookieFile);
    }
    $body = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $redirect = curl_getinfo($ch, CURLINFO_REDIRECT_URL);
    curl_close($ch);
    return ['code' => $code, 'body' => $body, 'redirect' => $redirect];
}

echo "=== Testing Standalone Form Flow for signup.php & login.php ===\n\n";

$testEmail = 'page.tester.' . time() . '@isatu.edu.ph';
$testPass = 'PageSecret2026!';

// 1. Submit signup.php Step 1
echo "[1] Submitting signup.php Step 1 (Send OTP)...\n";
$step1 = curlRequest('http://localhost/mhrs/signup.php', [
    'form_action' => 'send_otp',
    'name' => 'Standalone Form Evaluator',
    'email' => $testEmail,
    'phone' => '9179998877',
    'affiliation' => 'faculty',
    'password' => $testPass,
    'confirm_password' => $testPass
], $cookieFile);

echo "  HTTP Code: {$step1['code']}\n";
$hasStep2 = strpos($step1['body'], 'Verify Email Code') !== false;
echo "  Rendered Step 2: " . ($hasStep2 ? "YES" : "NO") . "\n";

// Retrieve generated OTP from DB
$stmt = $pdo->prepare("SELECT otp_code FROM user_otps WHERE email = ? AND is_used = 0 ORDER BY id DESC LIMIT 1");
$stmt->execute([$testEmail]);
$otp = $stmt->fetchColumn();
echo "  Retrieved OTP: {$otp}\n\n";

// 2. Submit signup.php Step 2 (Verify OTP) with redirect=booking&room_id=rm-101
echo "[2] Submitting signup.php Step 2 (Verify OTP) with redirect=booking...\n";
$step2 = curlRequest('http://localhost/mhrs/signup.php', [
    'form_action' => 'verify_otp',
    'email' => $testEmail,
    'otp_code' => $otp,
    'redirect' => 'booking',
    'room_id' => 'rm-101'
], $cookieFile);

echo "  HTTP Code: {$step2['code']} (Expected 302 redirect)\n";
echo "  Redirect target: {$step2['redirect']}\n";
$targetValid = strpos($step2['redirect'], 'index.php?action=book&room_id=rm-101') !== false;
echo "  Redirect matches booking intent: " . ($targetValid ? "YES" : "NO") . "\n\n";

// 3. Clear cookie and test login.php with redirect=booking
echo "[3] Testing login.php with created user and redirect=booking...\n";
if (file_exists($cookieFile)) unlink($cookieFile);

$loginPost = curlRequest('http://localhost/mhrs/login.php', [
    'email' => $testEmail,
    'password' => $testPass,
    'redirect' => 'booking',
    'room_id' => 'rm-102'
], $cookieFile);

echo "  HTTP Code: {$loginPost['code']} (Expected 302 redirect)\n";
echo "  Redirect target: {$loginPost['redirect']}\n";
$loginTargetValid = strpos($loginPost['redirect'], 'index.php?action=book&room_id=rm-102') !== false;
echo "  Redirect matches booking intent: " . ($loginTargetValid ? "YES" : "NO") . "\n\n";

// Clean up
$pdo->prepare("DELETE FROM user_otps WHERE email = ?")->execute([$testEmail]);
$pdo->prepare("DELETE FROM users WHERE email = ?")->execute([$testEmail]);
if (file_exists($cookieFile)) unlink($cookieFile);

if ($hasStep2 && $targetValid && $loginTargetValid) {
    echo "=== ALL STANDALONE FORM FLOW TESTS PASSED WITH 100% SUCCESS! ===\n";
} else {
    echo "=== FLOW TEST FAILED ===\n";
    exit(1);
}
