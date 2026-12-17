<?php
require __DIR__ . '/../Modules/Forecast/forecast_model.php';
function check($condition, $message) { if (!$condition) throw new RuntimeException($message); }
$today = new DateTimeImmutable('2026-11-03', new DateTimeZone('Asia/Manila'));
$p = forecastPlan('days', 45, $today);
check($p['start']->format('Y-m-d') === '2026-11-04', 'Days start tomorrow');
$d = forecastDemand($p, 90, [], true);
check($d['quantity'] === 135, 'Scale recent daily demand to selected horizon');
$p = forecastPlan('months', 3, $today);
check($p['days'] === 90 && $p['end']->format('Y-m-d') === '2027-03-01', 'Cross-year monthly range');
$d = forecastDemand($p, 90, [12 => 100, 1 => 50, 2 => 40], true);
check($d['quantity'] === 190 && count($d['breakdown']) === 3, 'Sum matching months, not peak times months');
$d = forecastDemand($p, 30, [12 => 100], true);
check($d['quantity'] === 159 && $d['quality'] === 'Limited history', 'Missing month fallback accounts for actual month length');
$d = forecastDemand($p, 0, [], false);
check(!$d['available'] && $d['quantity'] === 0, 'No invented demand without sales');
$d = forecastDemand($p, 0, [12 => 100], false);
check(!$d['available'], 'Partial seasonal history cannot produce a complete period forecast');
$p = forecastPlan('months', 1, new DateTimeImmutable('2028-01-31'));
check($p['days'] === 29, 'Leap year month length');
foreach ([['days',0], ['months',13], ['days',366], ['other',1]] as $args) {
    try { forecastPlan($args[0], $args[1], $today); throw new RuntimeException('Invalid input accepted'); }
    catch (InvalidArgumentException $e) { }
}
echo "Forecast model: all checks passed\n";
