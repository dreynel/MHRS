<?php
/**
 * Test standalone login.php and signup.php pages
 */
function testUrl($url, $expectedCode = 200, $expectedString = '') {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, false);
    $response = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $passed = ($code === $expectedCode);
    if ($expectedString && strpos($response, $expectedString) === false) {
        $passed = false;
    }
    echo "URL: {$url}\n";
    echo "  HTTP Code: {$code} (Expected: {$expectedCode})\n";
    if ($expectedString) {
        $hasStr = strpos($response, $expectedString) !== false;
        echo "  Contains '{$expectedString}': " . ($hasStr ? "YES" : "NO") . "\n";
    }
    echo "  Result: " . ($passed ? "PASS" : "FAIL") . "\n\n";
    return $passed;
}

echo "=== Testing Standalone Login and Sign Up Pages ===\n\n";

$pass1 = testUrl('http://localhost/mhrs/login.php', 200, 'Guest Login');
$pass2 = testUrl('http://localhost/mhrs/login.php?redirect=booking&room_id=rm-101', 200, 'Reservation Trapping:');
$pass3 = testUrl('http://localhost/mhrs/signup.php', 200, 'Guest Registration');
$pass4 = testUrl('http://localhost/mhrs/signup.php?step=verify&email=test%40isatu.edu.ph', 200, 'Verify Email Code');

if ($pass1 && $pass2 && $pass3 && $pass4) {
    echo "=== ALL 4 PAGE TESTS PASSED WITH 100% SUCCESS! ===\n";
} else {
    echo "=== SOME TESTS FAILED ===\n";
    exit(1);
}
