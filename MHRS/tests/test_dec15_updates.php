<?php
/**
 * MHRS End-to-End Verification Suite for Dec 15 Updates + Hardening
 * Runs against local PHP built-in server or direct HTTP against localhost/MHRS,
 * or starts an ephemeral PHP built-in server on 127.0.0.1:8099.
 */

$baseUrl = $argv[1] ?? 'http://127.0.0.1:8099';
$cookieJar = sys_get_temp_dir() . '/mhrs_test_cookies_' . getmypid() . '.txt';
@unlink($cookieJar);

$passed = 0;
$failed = 0;

function assertTrue(bool $cond, string $label, string $detail = ''): void {
    global $passed, $failed;
    if ($cond) {
        $passed++;
        echo "[PASS] {$label}\n";
    } else {
        $failed++;
        echo "[FAIL] {$label}" . ($detail ? " — {$detail}" : "") . "\n";
    }
}

function httpReq(string $method, string $url, ?array $jsonBody = null, string $cookieJar = ''): array {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
    curl_setopt($ch, CURLOPT_TIMEOUT, 15);
    if ($cookieJar !== '') {
        curl_setopt($ch, CURLOPT_COOKIEJAR, $cookieJar);
        curl_setopt($ch, CURLOPT_COOKIEFILE, $cookieJar);
    }
    $headers = ['Accept: application/json'];
    if ($jsonBody !== null) {
        $payload = json_encode($jsonBody);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
        $headers[] = 'Content-Type: application/json';
    }
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    $raw = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);
    return [
        'status' => $code,
        'raw'    => $raw,
        'json'   => is_string($raw) ? json_decode($raw, true) : null,
        'error'  => $err
    ];
}

echo "=== MHRS Dec 15 Updates End-to-End Verification ===\n";
echo "Target: {$baseUrl}\n\n";

// 1. Verify initial state & schema auto-migration
$stateRes = httpReq('GET', "{$baseUrl}/api/index.php?endpoint=state", null, $cookieJar);
assertTrue($stateRes['status'] === 200 && !empty($stateRes['json']['success']), 'GET state returns 200 and hydrates schema', "HTTP {$stateRes['status']}");

require_once __DIR__ . '/../config/db.php';
$pdo = getDatabaseConnection();
$maintTable = $pdo->query("SHOW TABLES LIKE 'room_maintenance'")->fetch();
assertTrue((bool)$maintTable, 'DB Schema: room_maintenance table exists');
$resCols = array_column($pdo->query("SHOW COLUMNS FROM reservations")->fetchAll(), 'Field');
assertTrue(
    in_array('discount_type', $resCols, true) &&
    in_array('valid_id_image', $resCols, true) &&
    in_array('policy_accepted', $resCols, true),
    'DB Schema: reservations has discount_type, valid_id_image, policy_accepted'
);

// 2. RBAC checks (Unauthenticated should get 401)
$unauthReports = httpReq('GET', "{$baseUrl}/api/index.php?endpoint=reports", null, $cookieJar);
assertTrue($unauthReports['status'] === 401, 'RBAC: Unauthenticated GET reports rejected (401)', "Got {$unauthReports['status']}");

$unauthMaint = httpReq('GET', "{$baseUrl}/api/index.php?endpoint=maintenance", null, $cookieJar);
assertTrue($unauthMaint['status'] === 401, 'RBAC: Unauthenticated GET maintenance rejected (401)', "Got {$unauthMaint['status']}");

$unauthDisc = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=discounts", ['student' => 25], $cookieJar);
assertTrue($unauthDisc['status'] === 401, 'RBAC: Unauthenticated POST discounts rejected (401)', "Got {$unauthDisc['status']}");

$unauthPay = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=payment-settings", ['ewallet_enabled' => 1], $cookieJar);
assertTrue($unauthPay['status'] === 401, 'RBAC: Unauthenticated POST payment-settings rejected (401)', "Got {$unauthPay['status']}");

// 3. Receptionist RBAC check (Allowed on maintenance, 403 on admin-only reports/discounts)
$recLogin = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=auth&action=login", [
    'email'    => 'mj.ramos@isatu.edu.ph',
    'password' => 'password123'
], $cookieJar);
assertTrue($recLogin['status'] === 200 && !empty($recLogin['json']['success']), 'Auth: Receptionist login succeeds');

$recReports = httpReq('GET', "{$baseUrl}/api/index.php?endpoint=reports", null, $cookieJar);
assertTrue($recReports['status'] === 403, 'RBAC: Receptionist blocked from Admin reports (403)', "Got {$recReports['status']}");

$recMaint = httpReq('GET', "{$baseUrl}/api/index.php?endpoint=maintenance", null, $cookieJar);
assertTrue($recMaint['status'] === 200 && !empty($recMaint['json']['success']), 'RBAC: Receptionist allowed on GET maintenance (200)', "Got {$recMaint['status']}");

// 4. Admin Login & Reports
$adminLogin = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=auth&action=login", [
    'email'    => 'r.mendoza@isatu.edu.ph',
    'password' => 'password123'
], $cookieJar);
assertTrue($adminLogin['status'] === 200 && !empty($adminLogin['json']['success']), 'Auth: Admin login succeeds');

foreach (['daily', 'weekly', 'monthly'] as $period) {
    $rep = httpReq('GET', "{$baseUrl}/api/index.php?endpoint=reports&period={$period}", null, $cookieJar);
    assertTrue(
        $rep['status'] === 200 &&
        !empty($rep['json']['success']) &&
        isset($rep['json']['sales']['labels'], $rep['json']['mostUsedRooms'], $rep['json']['bookings']['byStatus'], $rep['json']['payments']['byMethod']),
        "Graph Reports: {$period} dataset returns all 4 report sections",
        "HTTP {$rep['status']}"
    );
}

// 5. Payment Settings (E-Wallet & On-site Cashier + Policy Terms)
$paySave = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=payment-settings", [
    'ewallet_enabled'        => true,
    'onsite_cashier_enabled' => true
], $cookieJar);
assertTrue($paySave['status'] === 200 && !empty($paySave['json']['success']), 'Payment Settings: Admin saves E-Wallet & Cashier options');

// 6. Online Booking Validations (Policy, E-Wallet proof, Valid ID)
$testRef = 'ISATU-TEST-' . time();
$testEmail = 'dec15test_' . time() . '@isatu.edu.ph';
$tinyPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

// 6a. Missing policyAccepted -> 400
$noPolicy = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=reservations", [
    'refCode'        => $testRef . '-NP',
    'guestName'      => 'Test Student',
    'email'          => $testEmail,
    'phone'          => '9171234567',
    'affiliation'    => 'student',
    'roomId'         => 'rm-101',
    'checkIn'        => '2027-02-10',
    'checkOut'       => '2027-02-12',
    'paymentMethod'  => 'cashier',
    'validIdData'    => $tinyPng,
    'policyAccepted' => false
], $cookieJar);
assertTrue($noPolicy['status'] === 400, 'Reservation Policy: Rejects booking without policy acceptance (400)', "Got {$noPolicy['status']}");

// 6b. E-Wallet without receipt/ref -> 400
$noProof = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=reservations", [
    'refCode'        => $testRef . '-EW',
    'guestName'      => 'Test Student',
    'email'          => $testEmail,
    'phone'          => '9171234567',
    'affiliation'    => 'student',
    'roomId'         => 'rm-101',
    'checkIn'        => '2027-02-10',
    'checkOut'       => '2027-02-12',
    'paymentMethod'  => 'ewallet',
    'gcashRef'       => '-',
    'validIdData'    => $tinyPng,
    'policyAccepted' => true
], $cookieJar);
assertTrue($noProof['status'] === 400, 'E-Wallet: Rejects booking without receipt or reference number (400)', "Got {$noProof['status']}");

// 6c. Missing Valid ID -> 400
$noId = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=reservations", [
    'refCode'        => $testRef . '-ID',
    'guestName'      => 'Test Student',
    'email'          => $testEmail,
    'phone'          => '9171234567',
    'affiliation'    => 'student',
    'roomId'         => 'rm-101',
    'checkIn'        => '2027-02-10',
    'checkOut'       => '2027-02-12',
    'paymentMethod'  => 'cashier',
    'policyAccepted' => true
], $cookieJar);
assertTrue($noId['status'] === 400, 'Customer ID: Rejects online booking without Valid ID (400)', "Got {$noId['status']}");

// 6d. Valid online booking with ID + Policy + E-Wallet ref -> 200
$okBooking = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=reservations", [
    'refCode'        => $testRef,
    'guestName'      => 'Test Student',
    'email'          => $testEmail,
    'phone'          => '9171234567',
    'affiliation'    => 'student',
    'roomId'         => 'rm-101',
    'checkIn'        => '2027-02-10',
    'checkOut'       => '2027-02-12',
    'paymentMethod'  => 'ewallet',
    'gcashRef'       => 'GCASH-2027-9999',
    'idType'         => 'Student ID',
    'idNumber'       => 'ISATU-2026-0001',
    'validIdData'    => $tinyPng,
    'policyAccepted' => true
], $cookieJar);
assertTrue($okBooking['status'] === 200 && !empty($okBooking['json']['success']), 'Online Booking: Succeeds with Valid ID, Policy & E-Wallet Ref', $okBooking['raw'] ?? '');

$savedValidIdPath = $okBooking['json']['reservation']['validIdImage'] ?? '';
assertTrue(!empty($savedValidIdPath) && file_exists(__DIR__ . '/../' . $savedValidIdPath), 'Customer ID: Valid ID image saved to uploads/ids/');

// Verify auto-created user record
$uCheck = $pdo->prepare("SELECT * FROM users WHERE email = ? LIMIT 1");
$uCheck->execute([$testEmail]);
$uRow = $uCheck->fetch();
assertTrue($uRow && $uRow['id_type'] === 'Student ID' && !empty($uRow['valid_id_image']), 'Customer ID: Auto-created/synced customer profile in users table');

// 7. Admin Discount Auto-Recalculation (Fixed ₱500 on student)
$origDisc = $pdo->query("SELECT * FROM discount_settings")->fetchAll();
$discUpd = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=discounts", [
    'configs' => [
        'faculty' => ['type' => 'percent', 'percent' => 20],
        'student' => ['type' => 'fixed', 'amount' => 500],
        'alumni'  => ['type' => 'percent', 'percent' => 10],
        'partner' => ['type' => 'percent', 'percent' => 10],
        'senior'  => ['type' => 'percent', 'percent' => 20],
        'pwd'     => ['type' => 'percent', 'percent' => 20]
    ]
], $cookieJar);
assertTrue($discUpd['status'] === 200 && !empty($discUpd['json']['success']), 'Admin Discounts: Saved fixed ₱500 student discount');

$rCheck = $pdo->prepare("SELECT discount_type, discount_amount, total_amount FROM reservations WHERE ref_code = ?");
$rCheck->execute([$testRef]);
$rRow = $rCheck->fetch();
assertTrue(
    $rRow && $rRow['discount_type'] === 'fixed' && (float)$rRow['discount_amount'] === 500.0 && (float)$rRow['total_amount'] === 2500.0,
    'Admin Discounts: Pending student reservation auto-recalculated to ₱2,500 (₱3,000 - ₱500)',
    json_encode($rRow)
);

// Restore original discount_settings
$restoreStmt = $pdo->prepare("UPDATE discount_settings SET discount_type = ?, discount_percent = ?, discount_amount = ? WHERE affiliation_key = ?");
foreach ($origDisc as $od) {
    $restoreStmt->execute([$od['discount_type'] ?? 'percent', $od['discount_percent'], $od['discount_amount'] ?? 0, $od['affiliation_key']]);
}

// 8. Room Maintenance Schedule, Affected Guests, Booking Overlap Block & Resolve
$maintSave = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=maintenance", [
    'roomId'      => 'rm-101',
    'startDate'   => '2027-02-10',
    'endDate'     => '2027-02-12',
    'issueType'   => 'Scheduled',
    'reason'      => 'AC Deep Cleaning (Automated Test)',
    'markRoomNow' => false
], $cookieJar);
$maintId = $maintSave['json']['maintenanceId'] ?? 0;
$affected = $maintSave['json']['affectedReservations'] ?? [];
$foundAffected = false;
foreach ($affected as $af) {
    if (($af['refCode'] ?? '') === $testRef) $foundAffected = true;
}
assertTrue($maintSave['status'] === 200 && $maintId > 0, 'Maintenance: Scheduled maintenance saved');
assertTrue($foundAffected, 'Maintenance: Overlapping guest reservation detected in affectedReservations');

// Booking during scheduled maintenance should be blocked (409)
$blockedBook = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=reservations", [
    'refCode'        => $testRef . '-BLK',
    'guestName'      => 'Blocked Guest',
    'email'          => $testEmail,
    'phone'          => '9171234567',
    'affiliation'    => 'external',
    'roomId'         => 'rm-101',
    'checkIn'        => '2027-02-11',
    'checkOut'       => '2027-02-13',
    'paymentMethod'  => 'cashier',
    'validIdData'    => $tinyPng,
    'policyAccepted' => true
], $cookieJar);
assertTrue($blockedBook['status'] === 409, 'Maintenance: Booking overlapping scheduled maintenance blocked (409)', "Got {$blockedBook['status']}");

// Resolve maintenance
$resolveRes = httpReq('POST', "{$baseUrl}/api/index.php?endpoint=maintenance&action=resolve", ['id' => $maintId], $cookieJar);
assertTrue($resolveRes['status'] === 200 && !empty($resolveRes['json']['success']), 'Maintenance: Resolve maintenance succeeds');

// Cleanup test artifacts
$pdo->prepare("DELETE FROM reservations WHERE ref_code LIKE ?")->execute([$testRef . '%']);
$pdo->prepare("DELETE FROM users WHERE email = ?")->execute([$testEmail]);
if ($maintId > 0) {
    $pdo->prepare("DELETE FROM room_maintenance WHERE id = ?")->execute([$maintId]);
}
$pdo->prepare("DELETE FROM audit_logs WHERE action LIKE ? OR action LIKE ?")->execute(["%{$testRef}%", "%Automated Test%"]);
if (!empty($savedValidIdPath) && file_exists(__DIR__ . '/../' . $savedValidIdPath)) {
    @unlink(__DIR__ . '/../' . $savedValidIdPath);
}
@unlink($cookieJar);

echo "\n=== Summary: {$passed} passed, {$failed} failed ===\n";
exit($failed > 0 ? 1 : 0);
