<?php
/**
 * MHRS Native PHP Action - Upload Gallery Image
 * Handles file uploads into /uploads/gallery/
 */
require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../../config/session.php';
require_once __DIR__ . '/../../../config/helpers.php';

// Authentication check: Must be an authenticated Administrator
$currentUserCheck = getCurrentUser();
if (!$currentUserCheck || strtolower($currentUserCheck['role'] ?? '') !== 'admin') {
    jsonResponse(['success' => false, 'error' => 'Administrator privileges required.'], 403);
}

$uploadDir = dirname(dirname(dirname(__DIR__))) . '/uploads/gallery';
if (!is_dir($uploadDir)) {
    @mkdir($uploadDir, 0777, true);
}

$uploadedResults = [];
$allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
$allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
$maxBytes = 15 * 1024 * 1024; // 15MB

// Handle multipart/form-data $_FILES
if (!empty($_FILES)) {
    $fileEntries = [];
    foreach ($_FILES as $key => $fileData) {
        if (is_array($fileData['name'])) {
            $count = count($fileData['name']);
            for ($i = 0; $i < $count; $i++) {
                if ($fileData['error'][$i] === UPLOAD_ERR_OK && !empty($fileData['tmp_name'][$i])) {
                    $fileEntries[] = [
                        'name'     => $fileData['name'][$i],
                        'type'     => $fileData['type'][$i] ?? '',
                        'tmp_name' => $fileData['tmp_name'][$i],
                        'error'    => $fileData['error'][$i],
                        'size'     => $fileData['size'][$i],
                    ];
                }
            }
        } elseif ($fileData['error'] === UPLOAD_ERR_OK && !empty($fileData['tmp_name'])) {
            $fileEntries[] = $fileData;
        }
    }

    foreach ($fileEntries as $entry) {
        $ext = strtolower(pathinfo($entry['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, $allowedExts, true)) {
            continue;
        }
        if ($entry['size'] > $maxBytes) {
            continue;
        }

        if (function_exists('finfo_open')) {
            $finfo = finfo_open(FILEINFO_MIME_TYPE);
            $mime = finfo_file($finfo, $entry['tmp_name']);
            finfo_close($finfo);
            if (!in_array($mime, $allowedMimes, true)) {
                continue;
            }
        }

        $newFilename = 'gallery_' . date('Ymd_His') . '_' . bin2hex(random_bytes(5)) . '.' . $ext;
        $dest = $uploadDir . '/' . $newFilename;

        if (move_uploaded_file($entry['tmp_name'], $dest)) {
            $relUrl = 'uploads/gallery/' . $newFilename;
            $uploadedResults[] = [
                'src'  => $relUrl,
                'name' => $entry['name'],
                'size' => $entry['size'],
                'url'  => $relUrl
            ];
        }
    }
}

// Handle JSON base64 upload if provided
$jsonInput = getJsonInput();
if (!empty($jsonInput['base64'])) {
    $base64 = $jsonInput['base64'];
    $clientName = sanitizeString($jsonInput['name'] ?? 'gallery_photo.jpg');
    if (preg_match('/^data:image\/(\w+);base64,/', $base64, $type)) {
        $data = substr($base64, strpos($base64, ',') + 1);
        $data = base64_decode($data);
        $ext = strtolower($type[1]);
        if ($ext === 'jpeg') $ext = 'jpg';
        if (in_array($ext, $allowedExts, true) && $data !== false) {
            $newFilename = 'gallery_' . date('Ymd_His') . '_' . bin2hex(random_bytes(5)) . '.' . $ext;
            $dest = $uploadDir . '/' . $newFilename;
            if (file_put_contents($dest, $data)) {
                $relUrl = 'uploads/gallery/' . $newFilename;
                $uploadedResults[] = [
                    'src'  => $relUrl,
                    'name' => $clientName,
                    'size' => strlen($data),
                    'url'  => $relUrl
                ];
            }
        }
    }
}

if (!empty($uploadedResults)) {
    jsonResponse([
        'success' => true,
        'files'   => $uploadedResults,
        'src'     => $uploadedResults[0]['src'],
        'message' => count($uploadedResults) . ' image(s) uploaded successfully.'
    ]);
} else {
    jsonResponse([
        'success' => false,
        'error'   => 'No valid image files received or upload failed (allowed formats: JPG, PNG, WEBP, GIF).'
    ], 400);
}
