<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$path = isset($_GET['action']) ? $_GET['action'] : '';

// Rotas públicas (sem autenticação)
if ($method === 'GET' && ($path === 'gallery' || $path === 'categories')) {
    $data = getData();
    response($data[$path === 'gallery' ? 'gallery' : 'categories']);
}

// GET vídeos públicos
if ($method === 'GET' && $path === 'videos') {
    $videos = getVideos();
    response($videos['videos'] ?? []);
}

// Upload de vídeo (admin)
if ($method === 'POST' && $path === 'upload-video') {
    checkAuth();

    // Debug: ver o que foi recebido
    error_log('FILES: ' . print_r($_FILES, true));
    error_log('POST: ' . print_r($_POST, true));
    error_log('Content-Type: ' . ($_SERVER['CONTENT_TYPE'] ?? 'não definido'));

    if (!isset($_FILES['video']) || empty($_FILES['video']['tmp_name'])) {
        response(['error' => 'Nenhum ficheiro enviado', 'debug' => ['files' => $_FILES, 'post' => $_POST]], 400);
    }

    $file = $_FILES['video'];
    $allowedTypes = ['video/mp4', 'video/webm', 'video/ogg'];

    if (!in_array($file['type'], $allowedTypes)) {
        response(['error' => 'Tipo de ficheiro não permitido. Use MP4, WebM ou OGG.'], 400);
    }

    if ($file['size'] > 100 * 1024 * 1024) { // 100MB max
        response(['error' => 'Ficheiro demasiado grande (máx. 100MB)'], 400);
    }

    // Criar pasta de vídeos se não existir
    $videosDir = __DIR__ . '/../videos/';
    if (!is_dir($videosDir)) {
        mkdir($videosDir, 0755, true);
    }

    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = 'video_' . time() . '_' . rand(1000, 9999) . '.' . $extension;
    $destination = $videosDir . $filename;

    if (move_uploaded_file($file['tmp_name'], $destination)) {
        response(['url' => '/videos/' . $filename]);
    } else {
        response(['error' => 'Erro ao guardar ficheiro'], 500);
    }
}

// Upload de thumbnail para vídeo (admin)
if ($method === 'POST' && $path === 'upload-thumbnail') {
    checkAuth();

    if (!isset($_FILES['thumbnail'])) {
        response(['error' => 'Nenhum ficheiro enviado'], 400);
    }

    $result = saveBase64Image($_FILES['thumbnail']);
    if (isset($result['error'])) {
        response($result, 400);
    }
    // Retornar o data URI directamente para thumbnails
    response(['url' => $result['url']]);
}

// GET imagem por ID (retorna base64 data URI)
if ($method === 'GET' && strpos($path, 'image/') === 0) {
    $imageId = substr($path, 6); // Remove 'image/' prefix
    $images = getImages();

    if (isset($images['images'][$imageId])) {
        response(['url' => $images['images'][$imageId]['data']]);
    } else {
        response(['error' => 'Imagem não encontrada'], 404);
    }
}

// GET reviews públicas (apenas aprovadas)
if ($method === 'GET' && $path === 'reviews') {
    $data = getData();
    $reviews = isset($data['reviews']) ? $data['reviews'] : [];
    $images = getImages();

    // Filtrar apenas reviews aprovadas e resolver imagens
    $approvedReviews = array_filter($reviews, function ($r) {
        return isset($r['approved']) && $r['approved'] === true;
    });

    // Resolver IDs de imagem para base64
    $resolvedReviews = array_map(function ($review) use ($images) {
        if (!empty($review['userPhoto']) && isset($images['images'][$review['userPhoto']])) {
            $review['userPhoto'] = $images['images'][$review['userPhoto']]['data'];
        }
        if (!empty($review['projectPhoto']) && isset($images['images'][$review['projectPhoto']])) {
            $review['projectPhoto'] = $images['images'][$review['projectPhoto']]['data'];
        }
        return $review;
    }, array_values($approvedReviews));

    response($resolvedReviews);
}

// POST nova review (público - qualquer pessoa pode submeter)
if ($method === 'POST' && $path === 'reviews') {
    $data = getData();
    $input = json_decode(file_get_contents('php://input'), true);

    // Validar dados (apenas comentário é obrigatório)
    if (empty($input['text'])) {
        response(['error' => 'O comentário é obrigatório'], 400);
    }

    $newReview = [
        'id' => time() . rand(100, 999),
        'name' => strip_tags($input['name'] ?? 'Anónimo'),
        'location' => strip_tags($input['location'] ?? ''),
        'text' => strip_tags($input['text']),
        'rating' => min(5, max(1, intval($input['rating'] ?? 5))),
        'userPhoto' => $input['userPhoto'] ?? '',
        'projectPhoto' => $input['projectPhoto'] ?? '',
        'date' => date('Y-m-d'),
        'approved' => false // Pendente de aprovação
    ];

    if (!isset($data['reviews'])) $data['reviews'] = [];
    $data['reviews'][] = $newReview;
    saveData($data);

    // Enviar notificação por email ao admin
    require_once __DIR__ . '/notify-review.php';
    sendReviewNotificationEmail($newReview);

    response(['success' => true, 'message' => 'Obrigado! A sua avaliação será publicada após aprovação.'], 201);
}

// Upload de foto para review (público) - converte para base64
if ($method === 'POST' && $path === 'upload-review-photo') {
    if (!isset($_FILES['photo'])) {
        response(['error' => 'Nenhum ficheiro enviado'], 400);
    }

    $file = $_FILES['photo'];

    if ($file['size'] > 2 * 1024 * 1024) { // 2MB max para fotos de perfil
        response(['error' => 'Ficheiro demasiado grande (máx. 2MB)'], 400);
    }

    $result = saveBase64Image($file);
    if (isset($result['error'])) {
        response($result, 400);
    }
    // Retornar apenas o ID - a imagem fica só no images.json
    response(['id' => $result['id']]);
}

// Verificar autenticação para todas as outras rotas
checkAuth();

// GET todas as reviews (admin - inclui pendentes)
if ($method === 'GET' && $path === 'reviews-all') {
    $data = getData();
    $reviews = isset($data['reviews']) ? $data['reviews'] : [];
    $images = getImages();

    // Resolver IDs de imagem para base64
    $resolvedReviews = array_map(function ($review) use ($images) {
        if (!empty($review['userPhoto']) && isset($images['images'][$review['userPhoto']])) {
            $review['userPhoto'] = $images['images'][$review['userPhoto']]['data'];
        }
        if (!empty($review['projectPhoto']) && isset($images['images'][$review['projectPhoto']])) {
            $review['projectPhoto'] = $images['images'][$review['projectPhoto']]['data'];
        }
        return $review;
    }, $reviews);

    response($resolvedReviews);
}

// === GALERIA ===
if ($path === 'gallery') {
    $data = getData();

    if ($method === 'POST') {
        // Adicionar nova foto
        $input = json_decode(file_get_contents('php://input'), true);

        // Se for apenas um teste de autenticação, não criar item
        if (isset($input['test']) && $input['test'] === true) {
            response(['success' => true, 'message' => 'Autenticação válida']);
        }

        $newItem = [
            'id' => time() . rand(100, 999),
            'title' => $input['title'] ?? 'Sem título',
            'category' => $input['category'] ?? 'Outros',
            'image' => $input['image'] ?? ''
        ];

        $data['gallery'][] = $newItem;
        saveData($data);
        response($newItem, 201);
    }

    if ($method === 'PUT') {
        // Actualizar foto
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        foreach ($data['gallery'] as &$item) {
            if ($item['id'] == $id) {
                $item['title'] = $input['title'] ?? $item['title'];
                $item['category'] = $input['category'] ?? $item['category'];
                if (isset($input['image']) && !empty($input['image'])) {
                    $item['image'] = $input['image'];
                }
                break;
            }
        }

        saveData($data);
        response(['success' => true]);
    }

    if ($method === 'DELETE') {
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        // Encontrar e remover item
        foreach ($data['gallery'] as $key => $item) {
            if ($item['id'] == $id) {
                // Se a imagem é um ID de base64, remover do images.json
                if (isset($item['imageId'])) {
                    $images = getImages();
                    unset($images['images'][$item['imageId']]);
                    saveImages($images);
                }
                unset($data['gallery'][$key]);
                break;
            }
        }

        $data['gallery'] = array_values($data['gallery']);
        saveData($data);
        response(['success' => true]);
    }
}

// === UPLOAD DE IMAGEM (para pasta uploads) ===
if ($path === 'upload' && $method === 'POST') {
    if (!isset($_FILES['image'])) {
        response(['error' => 'Nenhum ficheiro enviado'], 400);
    }

    $file = $_FILES['image'];
    $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

    if (!in_array($file['type'], $allowedTypes)) {
        response(['error' => 'Tipo de ficheiro não permitido'], 400);
    }

    if ($file['size'] > 10 * 1024 * 1024) {
        response(['error' => 'Ficheiro demasiado grande (máx. 10MB)'], 400);
    }

    // Criar pasta uploads se não existir
    if (!is_dir(UPLOADS_DIR)) {
        mkdir(UPLOADS_DIR, 0755, true);
    }

    // Gerar nome único
    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $filename = 'img_' . time() . '_' . rand(1000, 9999) . '.' . $extension;
    $destination = UPLOADS_DIR . $filename;

    if (move_uploaded_file($file['tmp_name'], $destination)) {
        response(['url' => '/uploads/' . $filename]);
    } else {
        response(['error' => 'Erro ao guardar ficheiro'], 500);
    }
}

// === CATEGORIAS ===
if ($path === 'categories') {
    $data = getData();

    if ($method === 'POST') {
        $input = json_decode(file_get_contents('php://input'), true);

        $newCategory = [
            'id' => time(),
            'name' => $input['name'] ?? 'Nova Categoria',
            'description' => $input['description'] ?? ''
        ];

        $data['categories'][] = $newCategory;
        saveData($data);
        response($newCategory, 201);
    }

    if ($method === 'PUT') {
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        foreach ($data['categories'] as &$cat) {
            if ($cat['id'] == $id) {
                $cat['name'] = $input['name'] ?? $cat['name'];
                $cat['description'] = $input['description'] ?? $cat['description'];
                break;
            }
        }

        saveData($data);
        response(['success' => true]);
    }

    if ($method === 'DELETE') {
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        $data['categories'] = array_filter($data['categories'], function ($cat) use ($id) {
            return $cat['id'] != $id;
        });

        $data['categories'] = array_values($data['categories']);
        saveData($data);
        response(['success' => true]);
    }
}

// === REVIEWS (Admin) ===
if ($path === 'reviews') {
    $data = getData();
    if (!isset($data['reviews'])) $data['reviews'] = [];

    if ($method === 'PUT') {
        // Aprovar ou editar review
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        foreach ($data['reviews'] as &$review) {
            if ($review['id'] == $id) {
                if (isset($input['approved'])) $review['approved'] = $input['approved'];
                if (isset($input['name'])) $review['name'] = strip_tags($input['name']);
                if (isset($input['location'])) $review['location'] = strip_tags($input['location']);
                if (isset($input['text'])) $review['text'] = strip_tags($input['text']);
                if (isset($input['rating'])) $review['rating'] = min(5, max(1, intval($input['rating'])));
                break;
            }
        }

        saveData($data);
        response(['success' => true]);
    }

    if ($method === 'DELETE') {
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        // Encontrar a review para apagar as imagens associadas
        $reviewToDelete = null;
        foreach ($data['reviews'] as $review) {
            if ($review['id'] == $id) {
                $reviewToDelete = $review;
                break;
            }
        }

        // Apagar imagens associadas do images.json
        if ($reviewToDelete) {
            $images = getImages();
            $hasChanges = false;

            // Função para apagar imagem (suporta ID ou base64)
            $deleteImage = function ($photoRef) use (&$images, &$hasChanges) {
                if (empty($photoRef)) return;

                // Se é um ID (começa com img_)
                if (strpos($photoRef, 'img_') === 0 && isset($images['images'][$photoRef])) {
                    unset($images['images'][$photoRef]);
                    $hasChanges = true;
                    return;
                }

                // Se é base64, procurar pelo valor
                foreach ($images['images'] as $imgId => $imgData) {
                    if ($imgData['data'] === $photoRef) {
                        unset($images['images'][$imgId]);
                        $hasChanges = true;
                        return;
                    }
                }
            };

            $deleteImage($reviewToDelete['userPhoto'] ?? '');
            $deleteImage($reviewToDelete['projectPhoto'] ?? '');

            if ($hasChanges) {
                saveImages($images);
            }
        }

        $data['reviews'] = array_filter($data['reviews'], function ($r) use ($id) {
            return $r['id'] != $id;
        });

        $data['reviews'] = array_values($data['reviews']);
        saveData($data);
        response(['success' => true]);
    }
}

// === VÍDEOS (Admin) ===
if ($path === 'videos-admin') {
    checkAuth();
    $videos = getVideos();

    if ($method === 'POST') {
        // Adicionar novo vídeo
        $input = json_decode(file_get_contents('php://input'), true);

        $newVideo = [
            'id' => '' . time() . rand(100, 999),
            'title' => strip_tags($input['title'] ?? ''),
            'category' => strip_tags($input['category'] ?? ''),
            'videoUrl' => $input['videoUrl'] ?? '',
            'thumbnail' => $input['thumbnail'] ?? '',
            'description' => strip_tags($input['description'] ?? ''),
            'createdAt' => date('Y-m-d')
        ];

        if (!isset($videos['videos'])) $videos['videos'] = [];
        $videos['videos'][] = $newVideo;
        saveVideos($videos);
        response(['success' => true, 'video' => $newVideo], 201);
    }

    if ($method === 'PUT') {
        // Editar vídeo
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        foreach ($videos['videos'] as &$video) {
            if ($video['id'] == $id) {
                if (isset($input['title'])) $video['title'] = strip_tags($input['title']);
                if (isset($input['category'])) $video['category'] = strip_tags($input['category']);
                if (isset($input['videoUrl'])) $video['videoUrl'] = $input['videoUrl'];
                if (isset($input['thumbnail'])) $video['thumbnail'] = $input['thumbnail'];
                if (isset($input['description'])) $video['description'] = strip_tags($input['description']);
                break;
            }
        }

        saveVideos($videos);
        response(['success' => true]);
    }

    if ($method === 'DELETE') {
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'] ?? null;

        // Encontrar o vídeo para apagar o ficheiro físico
        $videoToDelete = null;
        foreach ($videos['videos'] as $video) {
            if ($video['id'] == $id) {
                $videoToDelete = $video;
                break;
            }
        }

        // Apagar ficheiro físico do vídeo
        if ($videoToDelete && !empty($videoToDelete['videoUrl'])) {
            $videoPath = __DIR__ . '/..' . $videoToDelete['videoUrl'];
            if (file_exists($videoPath)) {
                unlink($videoPath);
            }
        }

        // Apagar thumbnail se for base64 no images.json
        if ($videoToDelete && !empty($videoToDelete['thumbnail'])) {
            $thumb = $videoToDelete['thumbnail'];
            if (strpos($thumb, 'img_') === 0) {
                $images = getImages();
                if (isset($images['images'][$thumb])) {
                    unset($images['images'][$thumb]);
                    saveImages($images);
                }
            }
        }

        $videos['videos'] = array_filter($videos['videos'], function ($v) use ($id) {
            return $v['id'] != $id;
        });

        $videos['videos'] = array_values($videos['videos']);
        saveVideos($videos);
        response(['success' => true]);
    }
}

// Rota não encontrada
response(['error' => 'Rota não encontrada'], 404);
