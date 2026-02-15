<?php

/**
 * Upload de Imagens para Galeria - Arts&Crafts
 */

// LOGGING
$logFile = __DIR__ . '/upload_debug.log';
function logDebug($msg)
{
    global $logFile;
    $timestamp = date('Y-m-d H:i:s');
    file_put_contents($logFile, "[$timestamp] $msg\n", FILE_APPEND);
}

// Capturar todos os erros PHP
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', $logFile);

logDebug("=== UPLOAD IMAGE START ===");
logDebug("REQUEST_METHOD: " . $_SERVER['REQUEST_METHOD']);
logDebug("CONTENT_TYPE: " . ($_SERVER['CONTENT_TYPE'] ?? 'NOT SET'));
logDebug("CONTENT_LENGTH: " . ($_SERVER['CONTENT_LENGTH'] ?? 'NOT SET'));

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    logDebug("OPTIONS request - returning 200");
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    logDebug("ERROR: Not POST method");
    echo json_encode(['error' => 'Método não permitido']);
    http_response_code(405);
    exit();
}

logDebug("Loading config.php...");
require_once 'config.php';
logDebug("Config loaded");

logDebug("Checking auth...");
checkAuth();
logDebug("Auth OK");

logDebug("FILES array: " . print_r($_FILES, true));

if (!isset($_FILES['image']) || empty($_FILES['image']['tmp_name'])) {
    logDebug("ERROR: No file in \$_FILES['image']");
    logDebug("upload_max_filesize: " . ini_get('upload_max_filesize'));
    logDebug("post_max_size: " . ini_get('post_max_size'));
    echo json_encode(['error' => 'Nenhum ficheiro enviado']);
    http_response_code(400);
    exit();
}

$file = $_FILES['image'];
logDebug("File received: " . $file['name'] . " (" . $file['size'] . " bytes, " . $file['type'] . ")");
logDebug("File error code: " . $file['error']);

$allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

if (!in_array($file['type'], $allowedTypes)) {
    logDebug("ERROR: Invalid file type: " . $file['type']);
    echo json_encode(['error' => 'Tipo de ficheiro não permitido']);
    http_response_code(400);
    exit();
}

if ($file['size'] > 10 * 1024 * 1024) {
    logDebug("ERROR: File too large");
    echo json_encode(['error' => 'Ficheiro demasiado grande (máx. 10MB)']);
    http_response_code(400);
    exit();
}

$uploadsDir = dirname(__DIR__) . '/uploads/';
logDebug("Uploads dir: " . $uploadsDir);
logDebug("Uploads dir exists: " . (is_dir($uploadsDir) ? 'YES' : 'NO'));
logDebug("Uploads dir writable: " . (is_writable(dirname(__DIR__)) ? 'YES' : 'NO'));

if (!is_dir($uploadsDir)) {
    logDebug("Creating uploads dir...");
    $created = mkdir($uploadsDir, 0755, true);
    logDebug("Created: " . ($created ? 'YES' : 'NO'));
}

$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$filename = 'img_' . time() . '_' . rand(1000, 9999) . '.' . $extension;
$destination = $uploadsDir . $filename;
logDebug("Destination: " . $destination);

if (move_uploaded_file($file['tmp_name'], $destination)) {
    logDebug("SUCCESS: File saved to " . $destination);
    echo json_encode(['url' => '/uploads/' . $filename]);
} else {
    logDebug("ERROR: move_uploaded_file failed");
    logDebug("tmp_name exists: " . (file_exists($file['tmp_name']) ? 'YES' : 'NO'));
    logDebug("destination dir writable: " . (is_writable($uploadsDir) ? 'YES' : 'NO'));
    echo json_encode(['error' => 'Erro ao guardar ficheiro']);
    http_response_code(500);
}

logDebug("=== UPLOAD IMAGE END ===");
