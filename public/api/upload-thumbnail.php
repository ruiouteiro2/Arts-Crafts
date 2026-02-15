<?php

/**
 * Upload de Thumbnails para Vídeos - Arts&Crafts
 */

// LOGGING
$logFile = __DIR__ . '/upload_debug.log';
function logDebug($msg)
{
    global $logFile;
    $timestamp = date('Y-m-d H:i:s');
    file_put_contents($logFile, "[$timestamp] $msg\n", FILE_APPEND);
}

error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', $logFile);

logDebug("=== UPLOAD THUMBNAIL START ===");

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['error' => 'Método não permitido']);
    http_response_code(405);
    exit();
}

require_once 'config.php';
checkAuth();
logDebug("Auth OK");

// Verificar ficheiro
if (!isset($_FILES['thumbnail']) || empty($_FILES['thumbnail']['tmp_name'])) {
    echo json_encode(['error' => 'Nenhum ficheiro enviado']);
    http_response_code(400);
    exit();
}

$file = $_FILES['thumbnail'];
$allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

if (!in_array($file['type'], $allowedTypes)) {
    echo json_encode(['error' => 'Tipo de ficheiro não permitido']);
    http_response_code(400);
    exit();
}

// Pasta uploads (relativa ao api/)
$uploadsDir = dirname(__DIR__) . '/uploads/';

if (!is_dir($uploadsDir)) {
    mkdir($uploadsDir, 0755, true);
}

$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$filename = 'thumb_' . time() . '_' . rand(1000, 9999) . '.' . $extension;
$destination = $uploadsDir . $filename;

if (move_uploaded_file($file['tmp_name'], $destination)) {
    echo json_encode(['url' => '/uploads/' . $filename]);
} else {
    echo json_encode(['error' => 'Erro ao guardar ficheiro']);
    http_response_code(500);
}
