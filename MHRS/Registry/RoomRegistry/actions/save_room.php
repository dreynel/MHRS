<?php
/**
 * MHRS Native PHP Action - Create or Update Room Inventory Unit
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

$pdo = getDatabaseConnection();
$input = getJsonInput();

$id = strtolower(sanitizeString($input['id'] ?? ''));
$name = sanitizeString($input['name'] ?? '');
$category = strtolower(sanitizeString($input['category'] ?? 'standard'));
$pricePerNight = (float)($input['pricePerNight'] ?? ($input['price_per_night'] ?? 1500));
$capacity = sanitizeString($input['capacity'] ?? '2 Guests');
$size = sanitizeString($input['size'] ?? '28 sqm');
$status = sanitizeString($input['status'] ?? 'Available');
$description = sanitizeString($input['description'] ?? '');

if (empty($id) || empty($name)) {
    jsonResponse(['success' => false, 'error' => 'Room Code / ID and Room Title are required.'], 400);
}

if ($pricePerNight <= 0) {
    jsonResponse(['success' => false, 'error' => 'Nightly Base Rate must be greater than ₱0.'], 400);
}

// Check if room already exists to preserve image and audit properly
$existingStmt = $pdo->prepare("SELECT * FROM rooms WHERE id = ? LIMIT 1");
$existingStmt->execute([$id]);
$existingRoom = $existingStmt->fetch();

$amenitiesInput = $input['amenities'] ?? null;
if ($amenitiesInput !== null) {
    if (is_string($amenitiesInput)) {
        $amenitiesArr = array_values(array_filter(array_map('trim', explode(',', $amenitiesInput))));
    } elseif (is_array($amenitiesInput)) {
        $amenitiesArr = array_values(array_filter(array_map('trim', $amenitiesInput)));
    } else {
        $amenitiesArr = [];
    }
    $amenitiesJson = json_encode($amenitiesArr, JSON_UNESCAPED_UNICODE);
} else {
    if ($existingRoom && !empty($existingRoom['amenities'])) {
        $amenitiesJson = $existingRoom['amenities'];
    } else {
        $amenitiesJson = json_encode(['Air Conditioning', 'Free Wi-Fi', 'Hot Shower'], JSON_UNESCAPED_UNICODE);
    }
}

$image = sanitizeString($input['image'] ?? '');
if (empty($image)) {
    if ($existingRoom && !empty($existingRoom['image'])) {
        $image = $existingRoom['image'];
    } elseif ($category === 'deluxe') {
        $image = 'images/deluxe_suite.png';
    } elseif ($category === 'function') {
        $image = 'images/hero.png';
    } else {
        $image = 'images/standard_room.png';
    }
}

if (empty($description)) {
    if ($existingRoom && !empty($existingRoom['description'])) {
        $description = $existingRoom['description'];
    } else {
        $description = "{$name} for campus visitors and guests.";
    }
}

$imagesInput = $input['images'] ?? null;
$imagesJson = null;
if (is_array($imagesInput) && !empty($imagesInput)) {
    $imagesJson = json_encode($imagesInput, JSON_UNESCAPED_UNICODE);
} elseif (is_string($imagesInput) && !empty($imagesInput)) {
    $imagesJson = $imagesInput;
} elseif ($existingRoom && !empty($existingRoom['images'])) {
    $imagesJson = $existingRoom['images'];
}

$hasBathtub = isset($input['hasBathtub'])
    ? ($input['hasBathtub'] ? 1 : 0)
    : (isset($input['has_bathtub'])
        ? ($input['has_bathtub'] ? 1 : 0)
        : ($existingRoom ? (int)($existingRoom['has_bathtub'] ?? 0) : ($id === 'rm-103' ? 1 : 0)));

$stmt = $pdo->prepare("
    INSERT INTO rooms (id, name, category, price_per_night, capacity, size, image, images, status, amenities, has_bathtub, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        category = VALUES(category),
        price_per_night = VALUES(price_per_night),
        capacity = VALUES(capacity),
        size = VALUES(size),
        image = VALUES(image),
        images = VALUES(images),
        status = VALUES(status),
        amenities = VALUES(amenities),
        has_bathtub = VALUES(has_bathtub),
        description = VALUES(description)
");

$stmt->execute([
    $id,
    $name,
    $category,
    $pricePerNight,
    $capacity,
    $size,
    $image,
    $imagesJson,
    $status,
    $amenitiesJson,
    $hasBathtub,
    $description
]);

$upperId = strtoupper($id);
$currentUser = getCurrentUser();
$adminActor = $currentUser ? "{$currentUser['name']} ({$currentUser['role']})" : 'Dr. Roberto Mendoza (Admin)';
$actionType = $existingRoom ? 'updated' : 'registered new';

logAuditAction(
    $pdo,
    "Admin {$actionType} accommodation unit: {$name} ({$upperId}) - ₱" . number_format($pricePerNight, 2) . "/night [Status: {$status}]",
    $adminActor,
    'admin'
);

$state = getFullSystemState($pdo);
jsonResponse([
    'success' => true,
    'message' => "Accommodation {$name} (" . strtoupper($id) . ") saved successfully!",
    'state'   => $state
]);

