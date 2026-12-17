<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Native PHP Helper Functions & MySQL 8.0 State Hydrator
 */

// Polyfills for PHP < 8.0
if (!function_exists('str_starts_with')) {
    function str_starts_with(string $haystack, string $needle): bool {
        return $needle === '' || strpos($haystack, $needle) === 0;
    }
}
if (!function_exists('str_contains')) {
    function str_contains(string $haystack, string $needle): bool {
        return $needle === '' || strpos($haystack, $needle) !== false;
    }
}
if (!function_exists('str_ends_with')) {
    function str_ends_with(string $haystack, string $needle): bool {
        return $needle === '' || substr($haystack, -strlen($needle)) === $needle;
    }
}

function jsonResponse(array $data, int $statusCode = 200): void {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function getJsonInput(): array {
    $raw = file_get_contents('php://input');
    $decoded = !empty($raw) ? json_decode($raw, true) : null;
    if (is_array($decoded)) {
        return array_merge($_POST, $decoded);
    }
    return !empty($_POST) ? $_POST : [];
}

function sanitizeString(?string $str): string {
    return trim((string)$str);
}

/**
 * Format a room database row into the exact camelCase structure expected by the frontend
 */
function formatRoomRow(array $row): array {
    $amenities = [];
    if (!empty($row['amenities'])) {
        if (is_array($row['amenities'])) {
            $amenities = $row['amenities'];
        } else {
            $decoded = json_decode($row['amenities'], true);
            if (is_array($decoded)) {
                $amenities = $decoded;
            } else {
                $amenities = array_map('trim', explode(',', $row['amenities']));
            }
        }
    }

    $images = [];
    if (!empty($row['images'])) {
        if (is_array($row['images'])) {
            $images = $row['images'];
        } else {
            $decodedImages = json_decode($row['images'], true);
            if (is_array($decodedImages)) {
                $images = $decodedImages;
            }
        }
    }

    $primaryImage = $row['image'] ?: 'images/deluxe_room_1.jpg';
    $hasBathtub = isset($row['has_bathtub']) ? (bool)(int)$row['has_bathtub'] : ($row['id'] === 'rm-103');
    if (empty($images)) {
        $images = [
            ['src' => $primaryImage, 'title' => $row['name'] . ' - Bedroom Setup'],
            ['src' => 'images/deluxe_suite.png', 'title' => $row['name'] . ($hasBathtub ? ' - Private Ensuite Bathroom with Bathtub' : ' - Private Ensuite Bathroom & Shower')],
            ['src' => 'images/standard_room.png', 'title' => $row['name'] . ' - In-Room Amenities & Coffee Bar']
        ];
    }

    return [
        'id'            => $row['id'],
        'name'          => $row['name'],
        'category'      => $row['category'],
        'pricePerNight' => (float)$row['price_per_night'],
        'capacity'      => $row['capacity'],
        'size'          => $row['size'],
        'image'         => $primaryImage,
        'images'        => $images,
        'status'        => $row['status'] ?: 'Available',
        'hasBathtub'    => $hasBathtub,
        'has_bathtub'   => $hasBathtub ? 1 : 0,
        'amenities'     => $amenities,
        'description'   => $row['description'] ?? ''
    ];
}

/**
 * Format a reservation database row into the exact camelCase structure expected by the frontend
 */
function formatReservationRow(array $row): array {
    return [
        'refCode'          => $row['ref_code'],
        'userId'           => !empty($row['user_id']) ? (int)$row['user_id'] : null,
        'guestName'        => $row['guest_name'],
        'email'            => $row['email'],
        'phone'            => $row['phone'],
        'affiliation'      => $row['affiliation'],
        'affiliationLabel' => $row['affiliation_label'],
        'roomId'           => $row['room_id'],
        'roomName'         => $row['room_name'],
        'checkIn'          => $row['check_in'],
        'checkOut'         => $row['check_out'],
        'guestsCount'      => (int)$row['guests_count'],
        'kidsCount'        => (int)($row['kids_count'] ?? 0),
        'totalNights'      => (int)$row['total_nights'],
        'baseRatePerNight' => (float)$row['base_rate_per_night'],
        'discountPercent'  => (float)$row['discount_percent'],
        'discountType'     => $row['discount_type'] ?? 'percent',
        'discountAmount'   => (float)($row['discount_amount'] ?? 0.00),
        'totalAmount'      => (float)$row['total_amount'],
        'paymentTerm'      => $row['payment_term'] ?: 'full',
        'amountPaid'       => (float)$row['amount_paid'],
        'balance'          => (float)$row['balance'],
        'paymentMethod'    => $row['payment_method'] ?: 'ewallet',
        'gcashRef'         => $row['gcash_ref'] ?: '-',
        'receiptImage'     => !empty($row['receipt_image']) ? $row['receipt_image'] : '',
        'idType'           => $row['id_type'] ?? '',
        'idNumber'         => $row['id_number'] ?? '',
        'validIdImage'     => !empty($row['valid_id_image']) ? $row['valid_id_image'] : '',
        'idVerified'       => !empty($row['id_verified']),
        'policyAccepted'   => !empty($row['policy_accepted']),
        'policyAcceptedAt' => $row['policy_accepted_at'] ?? null,
        'paymentStatus'    => $row['payment_status'] ?: 'Pending Verification',
        'status'           => $row['status'] ?: 'Pending',
        'extraPersons'      => (int)($row['extra_persons'] ?? 0),
        'extraPersonRate'   => (float)($row['extra_person_rate'] ?? 300.00),
        'extraBeds'         => (int)($row['extra_beds'] ?? 0),
        'extraBedRate'      => (float)($row['extra_bed_rate'] ?? 600.00),
        'extraChargesTotal' => (float)($row['extra_charges_total'] ?? 0.00),
        'extraDetails'      => $row['extra_details'] ?? '',
        'checkedInAt'       => $row['checked_in_at'] ?? null,
        'checkedOutAt'      => $row['checked_out_at'] ?? null,
        'createdAt'        => $row['created_at']
    ];
}

/**
 * Format a staff database row into the exact structure expected by the frontend
 */
function formatStaffRow(array $row): array {
    return [
        'id'         => $row['id'],
        'name'       => $row['name'],
        'email'      => $row['email'],
        'role'       => $row['role'],
        'shift'      => $row['shift'],
        'status'     => $row['status'],
        'lastActive' => $row['last_active'] ?? 'Just now'
    ];
}

/**
 * Format an audit log database row
 */
function formatAuditRow(array $row): array {
    return [
        'id'        => $row['log_code'] ?: ('log-' . $row['id']),
        'timestamp' => $row['timestamp_label'],
        'user'      => $row['user_label'],
        'action'    => $row['action'],
        'type'      => $row['type'] ?: 'info'
    ];
}

/**
 * Record an audit log entry in MySQL 8.0
 */
function logAuditAction(PDO $pdo, string $action, ?string $userLabel = null, string $type = 'info'): void {
    try {
        if (!$userLabel) {
            if (!empty($_SESSION['mhrs_user_name'])) {
                $roleLabel = $_SESSION['mhrs_user_role'] ?? 'Staff';
                $userLabel = $_SESSION['mhrs_user_name'] . ' (' . $roleLabel . ')';
            } else {
                $activeRole = $_SESSION['mhrs_active_role'] ?? 'guest';
                if ($activeRole === 'admin') {
                    $userLabel = 'Dr. Roberto Mendoza (Admin)';
                } elseif ($activeRole === 'receptionist') {
                    $userLabel = 'Maria Joy Ramos (Front Desk)';
                } else {
                    $userLabel = 'Guest Client';
                }
            }
        }

        $logCode = 'log-' . (int)(microtime(true) * 1000);
        $timestampLabel = date('M j, Y h:i A');

        $stmt = $pdo->prepare("
            INSERT INTO audit_logs (log_code, timestamp_label, user_label, action, type)
            VALUES (?, ?, ?, ?, ?)
        ");
        $stmt->execute([$logCode, $timestampLabel, $userLabel, $action, $type]);
    } catch (Throwable $e) {
        // Ignore audit failure so main transaction is not interrupted
    }
}

/**
 * Format a gallery database row into structure expected by the frontend
 */
function formatGalleryRow(array $row): array {
    return [
        'id'            => $row['id'],
        'category'      => $row['category'],
        'categoryLabel' => !empty($row['category_label']) ? $row['category_label'] : ucfirst($row['category']),
        'src'           => $row['src'],
        'title'         => $row['title'],
        'description'   => $row['description'] ?? '',
        'displayOrder'  => (int)($row['display_order'] ?? 0),
        'createdAt'     => $row['created_at'] ?? null
    ];
}

/**
 * Format a room maintenance schedule row
 */
function formatMaintenanceRow(array $row): array {
    return [
        'id'         => (int)$row['id'],
        'roomId'     => $row['room_id'],
        'startDate'  => $row['start_date'],
        'endDate'    => $row['end_date'],
        'issueType'  => $row['issue_type'] ?: 'Scheduled',
        'reason'     => $row['reason'] ?: '',
        'notes'      => $row['notes'] ?? '',
        'status'     => $row['status'] ?: 'Scheduled',
        'reportedBy' => $row['reported_by'] ?: 'Staff',
        'createdAt'  => $row['created_at'] ?? null
    ];
}

/**
 * Fetch complete system state from MySQL 8.0
 */
function getFullSystemState(PDO $pdo): array {
    // 1. Rooms
    $roomsStmt = $pdo->query("SELECT * FROM rooms ORDER BY id ASC");
    $rooms = array_map('formatRoomRow', $roomsStmt->fetchAll());

    // 2. Reservations
    $resStmt = $pdo->query("SELECT * FROM reservations ORDER BY id DESC");
    $reservations = array_map('formatReservationRow', $resStmt->fetchAll());

    // 3. Staff
    $staffStmt = $pdo->query("SELECT * FROM staff ORDER BY id ASC");
    $staff = array_map('formatStaffRow', $staffStmt->fetchAll());

    // 4. Discounts (legacy numeric map + full typed configs)
    $discStmt = $pdo->query("SELECT * FROM discount_settings");
    $discounts = [
        'faculty' => 20,
        'student' => 20,
        'alumni'  => 10,
        'partner' => 10,
        'senior'  => 20,
        'pwd'     => 20
    ];
    $discountConfigs = [];
    foreach ($discounts as $k => $v) {
        $discountConfigs[$k] = [
            'type'        => 'percent',
            'percent'     => (float)$v,
            'amount'      => 0.0,
            'description' => ''
        ];
    }
    foreach ($discStmt->fetchAll() as $dRow) {
        $key = $dRow['affiliation_key'];
        $type = $dRow['discount_type'] ?? 'percent';
        $pct = (float)($dRow['discount_percent'] ?? 0);
        $amt = (float)($dRow['discount_amount'] ?? 0);
        $discounts[$key] = $pct;
        $discountConfigs[$key] = [
            'type'        => $type,
            'percent'     => $pct,
            'amount'      => $amt,
            'description' => $dRow['description'] ?? ''
        ];
    }

    // 5. Audit Logs
    $auditStmt = $pdo->query("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 100");
    $auditLogs = array_map('formatAuditRow', $auditStmt->fetchAll());

    // 6. Hotel Facility Gallery Photos
    $gallery = [];
    try {
        $galStmt = $pdo->query("SELECT * FROM gallery ORDER BY display_order ASC, id ASC");
        $gallery = array_map('formatGalleryRow', $galStmt->fetchAll());
    } catch (Throwable $t) {
        $gallery = [];
    }

    // 7. Payment Gateways & Reservation Policy Settings
    $defaultPolicyTerms = "1. Check-In & Check-Out: Standard check-in is 2:00 PM and check-out is 12:00 NN. Early check-in or late check-out is subject to room availability.\n2. Valid Identification: Guests must upload and present a valid government-issued ID, Student ID, Employee ID, or Senior/PWD ID upon booking and check-in.\n3. Payment Options: Reservations may be settled via E-Wallet (with proof of payment/reference number) or On-site Payment (Cashier) directly at the hotel front desk.\n4. Cancellation & No-Show: Cancellations must be made at least 24 hours prior to check-in. Unclaimed bookings on a First-Come, First-Served basis may be released.\n5. House Rules: Smoking inside rooms is strictly prohibited. Guests are responsible for any damage to hotel property during their stay.";
    $paymentSettings = [
        'cash_enabled'             => true,
        'onsite_cashier_enabled'   => true,
        'gcash_enabled'            => true,
        'ewallet_enabled'          => true,
        'online_banking_enabled'   => false,
        'policy_notice'            => 'You may settle your reservation via E-Wallet or On-site Payment (Cashier) directly at the hotel.',
        'reservation_policy_terms' => $defaultPolicyTerms
    ];
    try {
        $payStmt = $pdo->query("SELECT setting_key, setting_value FROM payment_settings");
        foreach ($payStmt->fetchAll() as $pRow) {
            $key = $pRow['setting_key'];
            $val = $pRow['setting_value'];
            if (in_array($key, ['cash_enabled', 'onsite_cashier_enabled', 'gcash_enabled', 'ewallet_enabled', 'online_banking_enabled'], true)) {
                $paymentSettings[$key] = ($val === '1' || $val === 'true' || $val === true);
            } else {
                $paymentSettings[$key] = $val;
            }
        }
        // Keep legacy aliases synced with new keys
        $paymentSettings['ewallet_enabled'] = $paymentSettings['ewallet_enabled'] || $paymentSettings['gcash_enabled'];
        $paymentSettings['onsite_cashier_enabled'] = $paymentSettings['onsite_cashier_enabled'] || $paymentSettings['cash_enabled'];
    } catch (Throwable $t) {
        // Fallback default
    }

    // 8. Room Maintenance Schedules
    $roomMaintenance = [];
    try {
        $maintStmt = $pdo->query("SELECT * FROM room_maintenance ORDER BY start_date ASC, id DESC");
        $roomMaintenance = array_map('formatMaintenanceRow', $maintStmt->fetchAll());
    } catch (Throwable $t) {
        $roomMaintenance = [];
    }

    return [
        'rooms'           => $rooms,
        'reservations'    => $reservations,
        'staff'           => $staff,
        'discounts'       => $discounts,
        'discountConfigs' => $discountConfigs,
        'auditLogs'       => $auditLogs,
        'gallery'         => $gallery,
        'paymentSettings' => $paymentSettings,
        'roomMaintenance' => $roomMaintenance
    ];
}


