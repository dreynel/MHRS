<?php
/**
 * MHRS Native PHP Action - Admin Graph Reports & Analytics
 * Provides Sales (daily/weekly/monthly), Most Used Room, Bookings, and Payments datasets.
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

requireAdminAuth();

$pdo = getDatabaseConnection();
$period = strtolower(sanitizeString($_GET['period'] ?? 'daily'));
if (!in_array($period, ['daily', 'weekly', 'monthly'], true)) {
    $period = 'daily';
}

$resRows = $pdo->query("SELECT * FROM reservations ORDER BY created_at ASC, id ASC")->fetchAll();
$roomRows = $pdo->query("SELECT id, name, price_per_night, status FROM rooms ORDER BY id ASC")->fetchAll();

// 1. Build Sales & Bookings Time-Series Buckets
$salesBuckets = [];
$bookingBuckets = [];
$today = new DateTime('today');

if ($period === 'daily') {
    for ($i = 13; $i >= 0; $i--) {
        $d = (clone $today)->modify("-{$i} days");
        $key = $d->format('Y-m-d');
        $label = $d->format('M d');
        $salesBuckets[$key] = ['label' => $label, 'sales' => 0.0, 'bookings' => 0];
    }
} elseif ($period === 'weekly') {
    for ($i = 7; $i >= 0; $i--) {
        $d = (clone $today)->modify("-{$i} weeks");
        $key = $d->format('o-\WW');
        $label = 'Wk ' . $d->format('W') . ' (' . $d->format('M d') . ')';
        $salesBuckets[$key] = ['label' => $label, 'sales' => 0.0, 'bookings' => 0];
    }
} else {
    for ($i = 11; $i >= 0; $i--) {
        $d = (clone $today)->modify("-{$i} months");
        $key = $d->format('Y-m');
        $label = $d->format('M Y');
        $salesBuckets[$key] = ['label' => $label, 'sales' => 0.0, 'bookings' => 0];
    }
}

// 2. Aggregators
$roomUsage = [];
foreach ($roomRows as $rm) {
    $roomUsage[$rm['id']] = [
        'roomId'        => $rm['id'],
        'roomName'      => $rm['name'],
        'bookingsCount' => 0,
        'nightsBooked'  => 0,
        'revenue'       => 0.0,
        'status'        => $rm['status']
    ];
}

$bookingsByStatus = [
    'Pending'    => 0,
    'Approved'   => 0,
    'Checked-in' => 0,
    'Completed'  => 0,
    'Declined'   => 0
];

$paymentsByMethod = [
    'ewallet' => ['label' => 'E-Wallet', 'count' => 0, 'amount' => 0.0],
    'cashier' => ['label' => 'On-site Payment (Cashier)', 'count' => 0, 'amount' => 0.0]
];

$paymentsByStatus = [
    'Paid'        => ['count' => 0, 'amount' => 0.0],
    'Downpayment' => ['count' => 0, 'amount' => 0.0],
    'Unpaid'      => ['count' => 0, 'amount' => 0.0]
];

$totalSalesAll = 0.0;
$totalBookingsAll = 0;

foreach ($resRows as $row) {
    $status = trim((string)($row['status'] ?? 'Pending'));
    $isCancelled = in_array(strtolower($status), ['declined', 'cancelled', 'canceled'], true);

    if ($isCancelled) {
        $bookingsByStatus['Declined']++;
    } elseif (isset($bookingsByStatus[$status])) {
        $bookingsByStatus[$status]++;
    } else {
        $bookingsByStatus[$status] = 1;
    }

    if ($isCancelled) {
        continue;
    }

    $totalBookingsAll++;
    $totalAmt = (float)($row['total_amount'] ?? 0);
    $amountPaid = (float)($row['amount_paid'] ?? 0);
    $balance = (float)($row['balance'] ?? 0);
    $nights = max(1, (int)($row['total_nights'] ?? 1));
    $totalSalesAll += $totalAmt;

    // Bucket by created_at (fallback check_in)
    $refDateStr = !empty($row['created_at']) ? $row['created_at'] : ($row['check_in'] ?? date('Y-m-d'));
    try {
        $dt = new DateTime($refDateStr);
        if ($period === 'daily') {
            $bKey = $dt->format('Y-m-d');
        } elseif ($period === 'weekly') {
            $bKey = $dt->format('o-\WW');
        } else {
            $bKey = $dt->format('Y-m');
        }
        if (isset($salesBuckets[$bKey])) {
            $salesBuckets[$bKey]['sales'] += $totalAmt;
            $salesBuckets[$bKey]['bookings'] += 1;
        }
    } catch (Throwable $ignore) {}

    // Room usage
    $rId = $row['room_id'] ?? '';
    if (!isset($roomUsage[$rId])) {
        $roomUsage[$rId] = [
            'roomId'        => $rId,
            'roomName'      => $row['room_name'] ?: $rId,
            'bookingsCount' => 0,
            'nightsBooked'  => 0,
            'revenue'       => 0.0,
            'status'        => 'Unknown'
        ];
    }
    $roomUsage[$rId]['bookingsCount'] += 1;
    $roomUsage[$rId]['nightsBooked'] += $nights;
    $roomUsage[$rId]['revenue'] += $totalAmt;

    // Payment method normalization
    $pm = strtolower(trim((string)($row['payment_method'] ?? 'ewallet')));
    $pmKey = in_array($pm, ['cash', 'cashier', 'onsite', 'on-site'], true) ? 'cashier' : 'ewallet';
    $paymentsByMethod[$pmKey]['count'] += 1;
    $paymentsByMethod[$pmKey]['amount'] += ($amountPaid > 0 ? $amountPaid : $totalAmt);

    // Payment settlement status
    if ($balance <= 0.01 && $amountPaid > 0) {
        $paymentsByStatus['Paid']['count'] += 1;
        $paymentsByStatus['Paid']['amount'] += $amountPaid;
    } elseif ($amountPaid > 0 && $balance > 0.01) {
        $paymentsByStatus['Downpayment']['count'] += 1;
        $paymentsByStatus['Downpayment']['amount'] += $amountPaid;
    } else {
        $paymentsByStatus['Unpaid']['count'] += 1;
        $paymentsByStatus['Unpaid']['amount'] += $totalAmt;
    }
}

// Sort Most Used Rooms descending by booking count, then revenue
$mostUsedRooms = array_values($roomUsage);
usort($mostUsedRooms, function ($a, $b) {
    if ($b['bookingsCount'] !== $a['bookingsCount']) {
        return $b['bookingsCount'] <=> $a['bookingsCount'];
    }
    return $b['revenue'] <=> $a['revenue'];
});

$labels = [];
$salesValues = [];
$bookingCounts = [];
foreach ($salesBuckets as $b) {
    $labels[] = $b['label'];
    $salesValues[] = round($b['sales'], 2);
    $bookingCounts[] = (int)$b['bookings'];
}

jsonResponse([
    'success' => true,
    'period'  => $period,
    'summary' => [
        'totalSales'    => round($totalSalesAll, 2),
        'totalBookings' => $totalBookingsAll,
        'mostUsedRoom'  => !empty($mostUsedRooms) ? $mostUsedRooms[0] : null
    ],
    'sales' => [
        'labels' => $labels,
        'values' => $salesValues
    ],
    'bookings' => [
        'labels'   => $labels,
        'counts'   => $bookingCounts,
        'byStatus' => $bookingsByStatus
    ],
    'mostUsedRooms' => $mostUsedRooms,
    'payments' => [
        'byMethod' => $paymentsByMethod,
        'byStatus' => $paymentsByStatus
    ]
]);
