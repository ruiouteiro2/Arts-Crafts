<?php

/**
 * Upload de Vídeos - Arts&Crafts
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

logDebug("=== UPLOAD VIDEO START ===");
logDebug("REQUEST_METHOD: " . $_SERVER['REQUEST_METHOD']);
logDebug("CONTENT_TYPE: " . ($_SERVER['CONTENT_TYPE'] ?? 'NOT SET'));
logDebug("CONTENT_LENGTH: " . ($_SERVER['CONTENT_LENGTH'] ?? 'NOT SET'));
logDebug("upload_max_filesize: " . ini_get('upload_max_filesize'));
logDebug("post_max_size: " . ini_get('post_max_size'));
logDebug("memory_limit: " . ini_get('memory_limit'));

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
logDebug("POST array: " . print_r($_POST, true));

if (!isset($_FILES['video']) || empty($_FILES['video']['tmp_name'])) {
    logDebug("ERROR: No file in \$_FILES['video']");
    echo json_encode(['error' => 'Nenhum ficheiro enviado']);
    http_response_code(400);
    exit();
}

$file = $_FILES['video'];
logDebug("File received: " . $file['name'] . " (" . $file['size'] . " bytes, " . $file['type'] . ")");
logDebug("File error code: " . $file['error']);
logDebug("File tmp_name: " . $file['tmp_name']);

$allowedTypes = ['video/mp4', 'video/webm', 'video/ogg'];

if (!in_array($file['type'], $allowedTypes)) {
    logDebug("ERROR: Invalid file type: " . $file['type']);
    echo json_encode(['error' => 'Tipo de ficheiro não permitido. Use MP4, WebM ou OGG.']);
    http_response_code(400);
    exit();
}

if ($file['size'] > 100 * 1024 * 1024) {
    logDebug("ERROR: File too large: " . $file['size']);
    echo json_encode(['error' => 'Ficheiro demasiado grande (máx. 100MB)']);
    http_response_code(400);
    exit();
}

$videosDir = dirname(__DIR__) . '/videos/';
logDebug("Videos dir: " . $videosDir);
logDebug("Videos dir exists: " . (is_dir($videosDir) ? 'YES' : 'NO'));
logDebug("Parent dir writable: " . (is_writable(dirname(__DIR__)) ? 'YES' : 'NO'));

if (!is_dir($videosDir)) {
    logDebug("Creating videos dir...");
    $created = mkdir($videosDir, 0755, true);
    logDebug("Created: " . ($created ? 'YES' : 'NO'));
    if (!$created) {
        logDebug("mkdir error: " . error_get_last()['message']);
    }
}

$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$filename = 'video_' . time() . '_' . rand(1000, 9999) . '.' . $extension;
$destination = $videosDir . $filename;
logDebug("Destination: " . $destination);

if (move_uploaded_file($file['tmp_name'], $destination)) {
    logDebug("SUCCESS: Video saved to " . $destination);
    echo json_encode(['url' => '/videos/' . $filename]);
} else {
    logDebug("ERROR: move_uploaded_file failed");
    logDebug("tmp_name exists: " . (file_exists($file['tmp_name']) ? 'YES' : 'NO'));
    logDebug("videos dir writable: " . (is_writable($videosDir) ? 'YES' : 'NO'));
    $err = error_get_last();
    if ($err) logDebug("Last error: " . $err['message']);
    echo json_encode(['error' => 'Erro ao guardar ficheiro']);
    http_response_code(500);
}

logDebug("=== UPLOAD VIDEO END ===");
