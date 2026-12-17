<?php
/**
 * MHRS Native PHP Action - Get Room Maintenance Schedules & Calendar Events
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

requireStaffAuth();

$pdo = getDatabaseConnection();

$maintRows = $pdo->query("SELECT * FROM room_maintenance ORDER BY start_date ASC, id DESC")->fetchAll();
$roomRows = $pdo->query("SELECT id, name, status FROM rooms ORDER BY id ASC")->fetchAll();
$resRows = $pdo->query("SELECT * FROM reservations WHERE status NOT IN ('Declined', 'Cancelled') ORDER BY check_in ASC")->fetchAll();

$roomMap = [];
foreach ($roomRows as $rm) {
    $roomMap[$rm['id']] = $rm['name'];
}

$events = [];

// Maintenance blocks (red / orange on calendar)
foreach ($maintRows as $m) {
    if ($m['status'] === 'Resolved') continue;
    $rName = $roomMap[$m['room_id']] ?? strtoupper($m['room_id']);
    $isUnexpected = strtolower($m['issue_type']) === 'unexpected';
    $events[] = [
        'id'              => 'maint-' . $m['id'],
        'title'           => "🔧 {$rName}: {$m['reason']}",
        'start'           => $m['start_date'],
        'end'             => date('Y-m-d', strtotime($m['end_date'] . ' +1 day')),
        'backgroundColor' => $isUnexpected ? '#dc3545' : '#fd7e14',
        'borderColor'     => $isUnexpected ? '#b02a37' : '#e8590c',
        'textColor'       => '#ffffff',
        'extendedProps'   => [
            'eventType'  => 'maintenance',
            'recordId'   => (int)$m['id'],
            'roomId'     => $m['room_id'],
            'roomName'   => $rName,
            'issueType'  => $m['issue_type'],
            'reason'     => $m['reason'],
            'notes'      => $m['notes'] ?? '',
            'status'     => $m['status'],
            'reportedBy' => $m['reported_by']
        ]
    ];
}

// Reservation blocks (blue / green / amber on calendar)
foreach ($resRows as $r) {
    $st = $r['status'];
    $color = '#0d6efd';
    if ($st === 'Checked-in') $color = '#198754';
    elseif ($st === 'Pending') $color = '#6c757d';
    elseif ($st === 'Completed') $color = '#20c997';

    $events[] = [
        'id'              => 'res-' . $r['ref_code'],
        'title'           => "🛏 {$r['room_name']} — {$r['guest_name']} ({$st})",
        'start'           => $r['check_in'],
        'end'             => $r['check_out'],
        'backgroundColor' => $color,
        'borderColor'     => $color,
        'textColor'       => '#ffffff',
        'extendedProps'   => [
            'eventType' => 'reservation',
            'refCode'   => $r['ref_code'],
            'roomId'    => $r['room_id'],
            'roomName'  => $r['room_name'],
            'guestName' => $r['guest_name'],
            'email'     => $r['email'],
            'phone'     => $r['phone'],
            'status'    => $st
        ]
    ];
}

jsonResponse([
    'success'     => true,
    'maintenance' => array_map('formatMaintenanceRow', $maintRows),
    'events'      => $events
]);
