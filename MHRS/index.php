<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Native PHP Main Application Entrypoint (100% MySQL 8.0 Backed)
 */
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/config/session.php';
require_once __DIR__ . '/config/helpers.php';

$isStaff = isStaffAuthenticated();
$isGuest = isGuestAuthenticated();
$currentUser = getCurrentUser();
$guestUser = getGuestUser();

if (!$isStaff) {
    // Non-staff visitors (guests or guest user accounts) are strictly in guest role
    setCurrentRole('guest');
    if (isset($_GET['role']) && in_array(strtolower($_GET['role']), ['admin', 'receptionist'], true)) {
        header('Location: admin/index.php');
        exit;
    }
} else {
    // Authenticated staff user: strictly enforce their authenticated database role
    // Authenticated staff user: on the landing page, default to guest view so landing page is never replaced
    $userRole = strtolower($currentUser['role'] ?? 'receptionist');
    $strictRole = ($userRole === 'admin') ? 'admin' : 'receptionist';
    setCurrentRole($strictRole);
    if (isset($_GET['portal']) || isset($_GET['view'])) {
        setCurrentRole($strictRole);
    } else {
        setCurrentRole('guest');
    }
}

$pdo = getDatabaseConnection();
$initialState = getFullSystemState($pdo);
$sessionData = [
    'authenticated'      => $isStaff,
    'role'               => getCurrentRole(),
    'user'               => $currentUser,
    'guestAuthenticated' => $isGuest,
    'guestUser'          => $guestUser,
    'mysqlVersion'       => $pdo->query("SELECT VERSION()")->fetchColumn() ?: '8.0'
];

// Read index.html and inject live MySQL 8.0 state before </head>
$htmlContent = file_get_contents(__DIR__ . '/index.html');
$stateScript = "<script>\n"
    . "  window.__MHRS_INITIAL_STATE__ = " . json_encode($initialState, JSON_UNESCAPED_UNICODE) . ";\n"
    . "  window.__MHRS_SESSION__ = " . json_encode($sessionData, JSON_UNESCAPED_UNICODE) . ";\n"
    . "</script>\n</head>";

$htmlOutput = str_replace('</head>', $stateScript, $htmlContent);
$appJsMtime = file_exists(__DIR__ . '/js/app.js') ? filemtime(__DIR__ . '/js/app.js') : time();
$htmlOutput = preg_replace('/js\/app\.js(\?v=[^"\'\s>]+)?/', 'js/app.js?v=' . $appJsMtime, $htmlOutput);
$cssMtime = file_exists(__DIR__ . '/css/custom.css') ? filemtime(__DIR__ . '/css/custom.css') : time();
$htmlOutput = preg_replace('/css\/custom\.css(\?v=[^"\'\s>]+)?/', 'css/custom.css?v=' . $cssMtime, $htmlOutput);
echo $htmlOutput;

