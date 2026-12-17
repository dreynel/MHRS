<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Native PHP Session & RBAC Authentication Management
 */

if (session_status() === PHP_SESSION_NONE) {
    $isSecure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
                (isset($_SERVER['SERVER_PORT']) && (int)$_SERVER['SERVER_PORT'] === 443) ||
                (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');

    if (!headers_sent()) {
        session_set_cookie_params([
            'lifetime' => 86400 * 7,
            'path'     => '/',
            'httponly' => true,
            'samesite' => 'Lax',
            'secure'   => $isSecure
        ]);
        session_start();
    } else {
        @session_start();
    }
}

function isAuthenticated(): bool {
    return !empty($_SESSION['mhrs_user_id']) || !empty($_SESSION['mhrs_guest_id']);
}

function isStaffAuthenticated(): bool {
    return !empty($_SESSION['mhrs_user_id']);
}

function isGuestAuthenticated(): bool {
    return !empty($_SESSION['mhrs_guest_id']);
}

function getGuestUser(): ?array {
    if (!isGuestAuthenticated()) {
        return null;
    }
    return [
        'id'               => $_SESSION['mhrs_guest_id'],
        'name'             => $_SESSION['mhrs_guest_name'] ?? 'Guest User',
        'email'            => $_SESSION['mhrs_guest_email'] ?? '',
        'phone'            => $_SESSION['mhrs_guest_phone'] ?? '',
        'affiliation'      => $_SESSION['mhrs_guest_affiliation'] ?? 'external',
        'affiliationLabel' => $_SESSION['mhrs_guest_affiliation_label'] ?? 'External Visitor / Guest',
        'idType'           => $_SESSION['mhrs_guest_id_type'] ?? '',
        'idNumber'         => $_SESSION['mhrs_guest_id_number'] ?? '',
        'validIdImage'     => $_SESSION['mhrs_guest_valid_id_image'] ?? '',
        'idVerified'       => !empty($_SESSION['mhrs_guest_id_verified'])
    ];
}

function loginGuestUser(array $user): void {
    $_SESSION['mhrs_guest_id'] = $user['id'];
    $_SESSION['mhrs_guest_name'] = $user['name'] ?? 'Guest User';
    $_SESSION['mhrs_guest_email'] = $user['email'] ?? '';
    $_SESSION['mhrs_guest_phone'] = $user['phone'] ?? '';
    $_SESSION['mhrs_guest_affiliation'] = $user['affiliation'] ?? 'external';
    $_SESSION['mhrs_guest_affiliation_label'] = $user['affiliation_label'] ?? 'External Visitor / Guest';
    $_SESSION['mhrs_guest_id_type'] = $user['id_type'] ?? '';
    $_SESSION['mhrs_guest_id_number'] = $user['id_number'] ?? '';
    $_SESSION['mhrs_guest_valid_id_image'] = $user['valid_id_image'] ?? '';
    $_SESSION['mhrs_guest_id_verified'] = !empty($user['id_verified']) ? 1 : 0;
    $_SESSION['mhrs_guest_last_activity'] = time();
}

function logoutGuestUser(): void {
    unset(
        $_SESSION['mhrs_guest_id'],
        $_SESSION['mhrs_guest_name'],
        $_SESSION['mhrs_guest_email'],
        $_SESSION['mhrs_guest_phone'],
        $_SESSION['mhrs_guest_affiliation'],
        $_SESSION['mhrs_guest_affiliation_label'],
        $_SESSION['mhrs_guest_id_type'],
        $_SESSION['mhrs_guest_id_number'],
        $_SESSION['mhrs_guest_valid_id_image'],
        $_SESSION['mhrs_guest_id_verified'],
        $_SESSION['mhrs_guest_last_activity']
    );
}

function getCurrentRole(): string {
    if (!isAuthenticated()) {
        return 'guest';
    }
    return $_SESSION['mhrs_active_role'] ?? 'guest';
}

function setCurrentRole(string $role): void {
    $allowed = ['guest', 'receptionist', 'admin'];
    if (!in_array($role, $allowed, true)) {
        $role = 'guest';
    }
    if (!isAuthenticated() && $role !== 'guest') {
        $role = 'guest';
    }
    $_SESSION['mhrs_active_role'] = $role;
}

function getCurrentUser(): ?array {
    if (!isStaffAuthenticated()) {
        return null;
    }
    return [
        'id'    => $_SESSION['mhrs_user_id'],
        'name'  => $_SESSION['mhrs_user_name'] ?? 'Staff Member',
        'email' => $_SESSION['mhrs_user_email'] ?? '',
        'role'  => $_SESSION['mhrs_user_role'] ?? 'Receptionist',
        'shift' => $_SESSION['mhrs_user_shift'] ?? 'Morning Shift (6AM - 2PM)'
    ];
}

function isAdminAuthenticated(): bool {
    if (!isStaffAuthenticated()) {
        return false;
    }
    return strtolower((string)($_SESSION['mhrs_user_role'] ?? '')) === 'admin';
}

function requireStaffAuth(): array {
    if (!isStaffAuthenticated()) {
        if (function_exists('jsonResponse')) {
            jsonResponse([
                'success' => false,
                'error'   => 'Unauthorized: Staff authentication is required to access this resource.'
            ], 401);
        }
        http_response_code(401);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => false, 'error' => 'Unauthorized: Staff authentication is required.']);
        exit;
    }
    return getCurrentUser();
}

function requireAdminAuth(): array {
    $user = requireStaffAuth();
    if (!isAdminAuthenticated()) {
        if (function_exists('jsonResponse')) {
            jsonResponse([
                'success' => false,
                'error'   => 'Forbidden: Executive Administrator privileges are required.'
            ], 403);
        }
        http_response_code(403);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => false, 'error' => 'Forbidden: Administrator privileges required.']);
        exit;
    }
    return $user;
}

function loginUser(array $user): void {
    $_SESSION['mhrs_user_id'] = $user['id'];
    $_SESSION['mhrs_user_name'] = $user['name'] ?? 'Staff Member';
    $_SESSION['mhrs_user_email'] = $user['email'] ?? '';
    $_SESSION['mhrs_user_role'] = $user['role'] ?? 'Receptionist';
    $_SESSION['mhrs_user_shift'] = $user['shift'] ?? 'Morning Shift (6AM - 2PM)';
    $_SESSION['mhrs_active_role'] = (strtolower($user['role'] ?? '') === 'admin') ? 'admin' : 'receptionist';
    $_SESSION['mhrs_last_activity'] = time();
}

function logoutUser(): void {
    $_SESSION = [];
    if (ini_get("session.use_cookies") && !headers_sent()) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params["path"],
            $params["domain"],
            $params["secure"],
            $params["httponly"]
        );
    }
    if (session_status() === PHP_SESSION_ACTIVE) {
        session_destroy();
    }
}

