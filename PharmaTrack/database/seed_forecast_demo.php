<?php
/**
 * Synthetic sales history for demonstrating demand forecasts.
 * CLI: php database/seed_forecast_demo.php [--apply]
 * Additive and repeatable: existing sales and current inventory are preserved.
 * Demo receipts are identified by invoice prefix DEMO-FC-V1- and explicit notes.
 */
if (PHP_SAPI !== 'cli') { http_response_code(403); exit('Run this seeder from the command line.'); }
require_once __DIR__ . '/../config/db.php';
$apply = in_array('--apply', $argv, true);
$today = new DateTimeImmutable('today', new DateTimeZone('Asia/Manila'));
$start = $today->setDate((int)$today->format('Y') - 2, 1, 1);
$pdo = getDatabaseConnection();
$products = $pdo->query('SELECT id, name, category, uom, unit_price, cost_price, is_bulk, stock FROM products ORDER BY id')->fetchAll();
if (!$products) { fwrite(STDERR, "No products found. Create products first.\n"); exit(1); }
$beforeStock = $pdo->query('SELECT id, stock FROM products ORDER BY id')->fetchAll();
$existing = array_fill_keys($pdo->query("SELECT invoice_no FROM sales WHERE invoice_no LIKE 'DEMO-FC-V1-%'")->fetchAll(PDO::FETCH_COLUMN), true);
$coverage = $pdo->query('SELECT YEAR(s.created_at) year, MONTH(s.created_at) month, COUNT(DISTINCT s.id) receipts, COUNT(DISTINCT si.product_id) products FROM sales s JOIN sale_items si ON si.sale_id=s.id GROUP BY YEAR(s.created_at), MONTH(s.created_at) ORDER BY year, month')->fetchAll();
echo json_encode(['mode' => $apply ? 'apply' : 'dry-run', 'products' => count($products), 'from' => $start->format('Y-m-d'), 'through' => $today->modify('-1 day')->format('Y-m-d'), 'existing_receipts' => (int)$pdo->query('SELECT COUNT(*) FROM sales')->fetchColumn(), 'existing_monthly_coverage' => $coverage], JSON_PRETTY_PRINT) . "\n";
$receipt = $pdo->prepare("INSERT INTO sales (invoice_no, cashier, subtotal, discount, customer_type, customer_name, total, payment_method, amount_paid, `change`, notes, created_at, updated_at) VALUES (?, 'Forecast Demo', ?, 0, 'regular', 'Demo walk-in customer', ?, 'Cash', ?, 0, 'SYNTHETIC FORECAST DEMO V1: simulated historical sales, not actual pharmacy revenue; current stock unchanged.', ?, ?)");
$item = $pdo->prepare('INSERT INTO sale_items (sale_id, product_id, product_name, quantity, unit_price, cost_price, subtotal, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
$added = 0; $lines = 0; $skipped = 0; $units = 0;
// Illustrative demand patterns for testing only, not evidence of medical seasonality.
$patterns = [
    [1.0,.9,.85,.8,.9,1.1,1.3,1.5,1.2,1.1,1.35,1.45],
    [.9,1.0,1.2,1.35,1.1,1.0,.85,.9,1.1,1.2,1.0,1.25],
    [1.1,1.0,.9,1.0,1.1,1.2,1.4,1.3,1.15,1.0,1.2,1.4]
];
try {
    if ($apply) $pdo->beginTransaction();
    for ($day = $start; $day < $today; $day = $day->modify('+1 day')) {
        // Two sample baskets a day; each catalog product is covered consistently.
        foreach ([0,1] as $basket) {
            $invoice = 'DEMO-FC-V1-' . $day->format('Ymd') . '-' . $basket;
            if (isset($existing[$invoice])) { $skipped++; continue; }
            $rows = []; $totalCents = 0;
            foreach ($products as $p) {
                $id = (int)$p['id'];
                if ($id % 2 !== $basket) continue;
                $hash = (int)sprintf('%u', crc32($day->format('Y-m-d') . ':' . $id));
                $season = $patterns[$id % count($patterns)][(int)$day->format('n') - 1];
                $growth = 1 + ((int)$day->format('Y') - (int)$start->format('Y')) * .08;
                if (!empty($p['is_bulk'])) {
                    // Bulk packs sell less frequently than individual retail units.
                    if ($hash % 5 !== 0) continue;
                    $qty = 1 + ($hash % 13 === 0 ? 1 : 0);
                } else {
                    $base = 2 + ($id % 7);
                    $variation = .7 + (($hash % 61) / 100);
                    $qty = max(1, (int)round($base * $season * $growth * $variation));
                }
                $priceCents = (int)round((float)$p['unit_price'] * 100);
                $lineCents = $qty * $priceCents;
                $rows[] = [$p, $qty, $lineCents];
                $totalCents += $lineCents;
            }
            if (!$rows) continue;
            $time = $day->format('Y-m-d') . ($basket === 0 ? ' 10:15:00' : ' 16:30:00');
            if ($apply) {
                $total = number_format($totalCents / 100, 2, '.', '');
                $receipt->execute([$invoice, $total, $total, $total, $time, $time]);
                $saleId = $pdo->lastInsertId();
                foreach ($rows as [$p, $qty, $lineCents]) {
                    $item->execute([$saleId, $p['id'], $p['name'], $qty, $p['unit_price'], $p['cost_price'], number_format($lineCents / 100, 2, '.', ''), $time, $time]);
                }
            }
            $added++; $lines += count($rows);
            foreach ($rows as $row) $units += $row[1];
        }
    }
    if ($apply) {
        if ($beforeStock !== $pdo->query('SELECT id, stock FROM products ORDER BY id')->fetchAll()) throw new RuntimeException('Current stock changed unexpectedly.');
        // Every product must have complete last-year month coverage and recent sales.
        $lastYear = (int)$today->format('Y') - 1;
        $check = $pdo->prepare('SELECT si.product_id, COUNT(DISTINCT MONTH(s.created_at)) months FROM sales s JOIN sale_items si ON si.sale_id=s.id WHERE s.created_at >= ? AND s.created_at < ? GROUP BY si.product_id');
        $check->execute(["{$lastYear}-01-01", ($lastYear+1) . '-01-01']);
        $monthsByProduct = $check->fetchAll(PDO::FETCH_KEY_PAIR);
        $check = $pdo->prepare('SELECT DISTINCT si.product_id FROM sales s JOIN sale_items si ON si.sale_id=s.id WHERE s.created_at >= ? AND s.created_at < ?');
        $check->execute([$today->modify('-30 days')->format('Y-m-d'), $today->format('Y-m-d')]);
        $recentProducts = array_fill_keys($check->fetchAll(PDO::FETCH_COLUMN), true);
        foreach ($products as $p) {
            if ((int)($monthsByProduct[$p['id']] ?? 0) !== 12 || !isset($recentProducts[$p['id']])) throw new RuntimeException('Missing forecast history for product ' . $p['id']);
        }
        $pdo->commit();
    }
    echo json_encode(['result' => $apply ? 'committed' : 'preview only; run with --apply to insert', 'receipts_added' => $added, 'sale_items_added' => $lines, 'units_added' => $units, 'existing_demo_receipts_skipped' => $skipped, 'current_stock_preserved' => true], JSON_PRETTY_PRINT) . "\n";
} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    fwrite(STDERR, 'Seeding failed: ' . $e->getMessage() . "\n"); exit(1);
}
