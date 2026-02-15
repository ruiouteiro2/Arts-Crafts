<?php
// Router para PHP built-in server
$uri = $_SERVER['REQUEST_URI'];
$path = parse_url($uri, PHP_URL_PATH);

// Se é um ficheiro estático que existe, servir directamente
if ($path !== '/' && file_exists(__DIR__ . $path) && !is_dir(__DIR__ . $path)) {
    // Não servir ficheiros PHP directamente (excepto index.php na raiz)
    if (pathinfo($path, PATHINFO_EXTENSION) === 'php' && $path !== '/index.php') {
        return false;
    }
    // Não servir ficheiros JSON directamente
    if (pathinfo($path, PATHINFO_EXTENSION) === 'json') {
        http_response_code(403);
        echo 'Forbidden';
        return true;
    }
    return false; // Deixar o PHP server servir o ficheiro
}

// Rotas API
if (strpos($path, '/api/') === 0) {
    // Se é um ficheiro PHP que existe, deixar servir directamente (uploads)
    $apiFile = __DIR__ . $path;
    if (file_exists($apiFile) && pathinfo($path, PATHINFO_EXTENSION) === 'php') {
        return false; // Let PHP serve the file directly
    }

    // Caso contrário, rotear para index.php
    $action = substr($path, 5); // Remove '/api/'
    $_GET['action'] = $action;
    require __DIR__ . '/api/index.php';
    return true;
}

// Tudo o resto vai para index.html (SPA)
if (file_exists(__DIR__ . '/index.html')) {
    include __DIR__ . '/index.html';
    return true;
}

return false;
