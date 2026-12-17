<?php
/**
 * MHRS Database Migration & Restructure CLI Tool
 * Usage:
 *   php database/migrate.php              (Safe idempotent migration - preserves data)
 *   php database/migrate.php --fresh      (Drop & recreate database from database/mhrs_db.sql)
 *   php database/migrate.php --check      (Verify DB connection & schema only)
 */

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('CLI access only.');
}

$rootDir = dirname(__DIR__);
$args = array_slice($argv, 1);
$isFresh = in_array('--fresh', $args, true) || in_array('--restructure', $args, true);
$isCheckOnly = in_array('--check', $args, true);

echo "============================================================\n";
echo " ISAT U MHRS - Database Migration & Restructure Utility\n";
echo "============================================================\n";

// 1. Ensure .env exists (copy from .env.example if missing)
$envFile = $rootDir . '/.env';
$envExample = $rootDir . '/.env.example';
if (!file_exists($envFile) && file_exists($envExample)) {
    if (@copy($envExample, $envFile)) {
        echo "[INFO] Created .env from .env.example\n";
    }
}

// 2. Ensure upload directories exist
$uploadDirs = [
    'uploads/ids',
    'uploads/receipts',
    'uploads/rooms',
    'uploads/gallery'
];
foreach ($uploadDirs as $relDir) {
    $absDir = $rootDir . '/' . $relDir;
    if (!is_dir($absDir)) {
        @mkdir($absDir, 0777, true);
        echo "[INFO] Created directory: {$relDir}\n";
    }
    $gitkeep = $absDir . '/.gitkeep';
    if (!file_exists($gitkeep)) {
        @file_put_contents($gitkeep, '');
    }
}

// 3. Parse DB credentials from environment / .env
$host = getenv('DB_HOST') ?: '127.0.0.1';
$port = getenv('DB_PORT') ?: '3306';
$dbname = getenv('DB_DATABASE') ?: (getenv('DB_NAME') ?: 'mhrs_db');
$username = getenv('DB_USERNAME') ?: (getenv('DB_USER') ?: 'root');
$password = getenv('DB_PASSWORD') !== false ? getenv('DB_PASSWORD') : (getenv('DB_PASS') !== false ? getenv('DB_PASS') : '');

if (file_exists($envFile)) {
    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#') continue;
        if (strpos($line, '=') !== false) {
            list($k, $v) = explode('=', $line, 2);
            $k = trim($k);
            $v = trim($v, " \t\n\r\0\x0B\"'");
            if ($k === 'DB_HOST') $host = $v;
            if ($k === 'DB_PORT') $port = $v;
            if ($k === 'DB_DATABASE' || $k === 'DB_NAME') $dbname = $v;
            if ($k === 'DB_USERNAME' || $k === 'DB_USER') $username = $v;
            if ($k === 'DB_PASSWORD' || $k === 'DB_PASS') $password = $v;
        }
    }
}

$pdoOptions = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

// Connect to MySQL server (try configured password, then empty password fallback for XAMPP)
$serverPdo = null;
$activePassword = $password;
$serverDsn = "mysql:host={$host};port={$port};charset=utf8mb4";

try {
    $serverPdo = new PDO($serverDsn, $username, $password, $pdoOptions);
} catch (PDOException $e1) {
    if ($password !== '') {
        try {
            $serverPdo = new PDO($serverDsn, $username, '', $pdoOptions);
            $activePassword = '';
            echo "[INFO] Connected using empty root password fallback (standard XAMPP default).\n";
        } catch (PDOException $e2) {
            fwrite(STDERR, "[ERROR] Cannot connect to MySQL at {$host}:{$port} as '{$username}'.\n");
            fwrite(STDERR, "        Please make sure MySQL is running (XAMPP Control Panel or MySQL80 service)\n");
            fwrite(STDERR, "        and verify credentials in .env.\n");
            fwrite(STDERR, "        Details: " . $e1->getMessage() . "\n");
            exit(1);
        }
    } else {
        fwrite(STDERR, "[ERROR] Cannot connect to MySQL at {$host}:{$port} as '{$username}'.\n");
        fwrite(STDERR, "        Please make sure MySQL is running and verify credentials in .env.\n");
        fwrite(STDERR, "        Details: " . $e1->getMessage() . "\n");
        exit(1);
    }
}

echo "[OK]   Connected to MySQL server ({$host}:{$port})\n";

// Helper to run SQL dump file statement by statement
function executeSqlFile(PDO $pdo, string $sqlFile): int {
    $sql = file_get_contents($sqlFile);
    if ($sql === false || trim($sql) === '') {
        throw new RuntimeException("SQL file is empty or unreadable: {$sqlFile}");
    }
    $lines = preg_split('/\r\n|\r|\n/', $sql);
    $buffer = '';
    $count = 0;
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || strpos($trimmed, '--') === 0) {
            continue;
        }
        $buffer .= $line . "\n";
        if (substr(rtrim($trimmed), -1) === ';') {
            $stmtSql = trim($buffer);
            $buffer = '';
            $upper = strtoupper($stmtSql);
            if ($stmtSql !== '' && $upper !== 'START TRANSACTION;' && $upper !== 'COMMIT;') {
                $pdo->exec($stmtSql);
                $count++;
            }
        }
    }
    if (trim($buffer) !== '') {
        $pdo->exec(trim($buffer));
        $count++;
    }
    return $count;
}

$sqlFile = file_exists($rootDir . '/database/mhrs_db.sql')
    ? $rootDir . '/database/mhrs_db.sql'
    : $rootDir . '/mhrs_db.sql';

// 4. Fresh Restructure Mode
if ($isFresh) {
    echo "[MODE] Fresh Restructure: Dropping and recreating `{$dbname}`...\n";
    $serverPdo->exec("DROP DATABASE IF EXISTS `{$dbname}`");
    $serverPdo->exec("CREATE DATABASE `{$dbname}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $dbPdo = new PDO("mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4", $username, $activePassword, $pdoOptions);
    $stmts = executeSqlFile($dbPdo, $sqlFile);
    echo "[OK]   Imported {$stmts} SQL statements from " . basename($sqlFile) . "\n";
} else {
    // Safe Mode: Create DB if missing
    $serverPdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbname}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    if (!$isCheckOnly) {
        echo "[MODE] Safe Migration (preserving existing data in `{$dbname}`)\n";
    } else {
        echo "[MODE] Schema Health Check (`{$dbname}`)\n";
    }
}

// 5. Trigger config/db.php auto-migration & verify all required tables/columns
require_once $rootDir . '/config/db.php';
$pdo = getDatabaseConnection();

$requiredTables = [
    'rooms',
    'reservations',
    'staff',
    'discount_settings',
    'payment_settings',
    'users',
    'user_otps',
    'gallery',
    'audit_logs',
    'inquiries',
    'room_maintenance'
];

$missingTables = [];
foreach ($requiredTables as $tbl) {
    $exists = $pdo->query("SHOW TABLES LIKE '{$tbl}'")->fetch();
    if (!$exists) {
        $missingTables[] = $tbl;
    }
}

if (!empty($missingTables)) {
    fwrite(STDERR, "[FAIL] Missing tables: " . implode(', ', $missingTables) . "\n");
    exit(1);
}

$resCols = array_column($pdo->query("SHOW COLUMNS FROM `reservations`")->fetchAll(), 'Field');
$requiredResCols = ['user_id', 'discount_type', 'discount_amount', 'id_type', 'id_number', 'valid_id_image', 'policy_accepted', 'policy_accepted_at'];
$missingResCols = array_diff($requiredResCols, $resCols);

$discCols = array_column($pdo->query("SHOW COLUMNS FROM `discount_settings`")->fetchAll(), 'Field');
$missingDiscCols = array_diff(['discount_type', 'discount_amount'], $discCols);

$userCols = array_column($pdo->query("SHOW COLUMNS FROM `users`")->fetchAll(), 'Field');
$missingUserCols = array_diff(['id_type', 'id_number', 'valid_id_image', 'id_verified'], $userCols);

if (!empty($missingResCols) || !empty($missingDiscCols) || !empty($missingUserCols)) {
    fwrite(STDERR, "[FAIL] Missing required columns after migration.\n");
    if ($missingResCols) fwrite(STDERR, "       reservations: " . implode(', ', $missingResCols) . "\n");
    if ($missingDiscCols) fwrite(STDERR, "       discount_settings: " . implode(', ', $missingDiscCols) . "\n");
    if ($missingUserCols) fwrite(STDERR, "       users: " . implode(', ', $missingUserCols) . "\n");
    exit(1);
}

echo "[OK]   All " . count($requiredTables) . " tables verified.\n";
echo "[OK]   All Dec 15 schema columns verified (discounts, valid IDs, policy, maintenance).\n";
echo "============================================================\n";
echo " Database is ready!\n";
echo "============================================================\n";
exit(0);
