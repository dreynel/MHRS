<?php
/** Date-aware, user-selected forecasting calculations. */
function forecastPlan(string $mode, int $count, DateTimeImmutable $today): array {
    if (!in_array($mode, ['days', 'months'], true) || $count < 1 || $count > ($mode === 'days' ? 365 : 12)) {
        throw new InvalidArgumentException('Choose 1-365 days or 1-12 months.');
    }
    $start = $mode === 'days' ? $today->modify('+1 day') : $today->modify('first day of next month');
    $end = $start->modify('+' . $count . ($mode === 'days' ? ' days' : ' months'));
    return ['mode' => $mode, 'count' => $count, 'start' => $start, 'end' => $end,
        'days' => (int)$start->diff($end)->days, 'history_year' => (int)$today->format('Y') - 1];
}
function forecastDemand(array $plan, int $recentSold, array $months, bool $hasRecentHistory): array {
    $daily = $recentSold / 30;
    $breakdown = [];
    $total = 0;
    $missing = 0;
    if ($plan['mode'] === 'days') {
        $total = (int)ceil($daily * $plan['days']);
        $missing = $hasRecentHistory ? 0 : 1;
        $basis = "Last 30 complete days: {$recentSold} sold / 30 x {$plan['days']} forecast days";
    } else {
        for ($i = 0; $i < $plan['count']; $i++) {
            $month = $plan['start']->modify("+{$i} months");
            $key = (int)$month->format('n');
            $known = array_key_exists($key, $months);
            $historical = $known ? (int)$months[$key] : null;
            $qty = $known ? $historical : ($hasRecentHistory ? (int)ceil($daily * (int)$month->format('t')) : 0);
            if (!$known) $missing++;
            $breakdown[] = ['month' => $month->format('M Y'), 'history_month' => $month->format('F') . ' ' . $plan['history_year'],
                'historical_sales' => $historical, 'quantity' => $qty,
                'basis' => $known ? 'Same month last year' : ($hasRecentHistory ? 'Recent sales estimate (no seasonal history)' : 'Insufficient data')];
            $total += $qty;
        }
        $basis = "Matching months in {$plan['history_year']}" . ($missing ? "; {$missing} month(s) without seasonal history; recent sales used where available" : '');
    }
    // Do not present an incomplete period total as a complete forecast.
    $available = $plan['mode'] === 'days' ? $hasRecentHistory : ($missing === 0 || $hasRecentHistory);
    return ['quantity' => $total, 'available' => $available, 'basis' => $basis, 'breakdown' => $breakdown,
        'quality' => !$available ? 'Insufficient data' : ($missing ? 'Limited history' : 'History available')];
}
