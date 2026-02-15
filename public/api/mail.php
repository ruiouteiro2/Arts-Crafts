<?php

/**
 * API de Envio de Email - Arts&Crafts
 * Usando PHPMailer com SMTP
 */

require_once __DIR__ . '/phpmailer/PHPMailer.php';
require_once __DIR__ . '/phpmailer/SMTP.php';
require_once __DIR__ . '/phpmailer/Exception.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Apenas POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['error' => 'Método não permitido']);
    http_response_code(405);
    exit();
}

// Configurações SMTP
$smtp_host = 'mail.artsecrafts.pt';
$smtp_port = 465;
$smtp_user = 'info@artsecrafts.pt';
$smtp_pass = 'rod;(HxA{*49%*9E';
$smtp_from = 'info@artsecrafts.pt';
$smtp_from_name = 'Arts&Crafts Website';
$smtp_to = 'info@artsecrafts.pt';

// Receber dados
$input = json_decode(file_get_contents('php://input'), true);

$name = isset($input['name']) ? strip_tags($input['name']) : '';
$email = isset($input['email']) ? filter_var($input['email'], FILTER_SANITIZE_EMAIL) : '';
$phone = isset($input['phone']) ? strip_tags($input['phone']) : 'Não fornecido';
$message = isset($input['message']) ? strip_tags($input['message']) : '';
$image = isset($input['image']) ? $input['image'] : null;
$imageName = isset($input['imageName']) ? strip_tags($input['imageName']) : 'imagem.jpg';

// Validação
if (empty($name) || empty($email) || empty($message)) {
    echo json_encode(['error' => 'Por favor preencha todos os campos obrigatórios']);
    http_response_code(400);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['error' => 'Email inválido']);
    http_response_code(400);
    exit();
}

// Criar instância PHPMailer com namespace completo
$mail = new \PHPMailer\PHPMailer\PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = $smtp_host;
    $mail->SMTPAuth   = true;
    $mail->Username   = $smtp_user;
    $mail->Password   = $smtp_pass;
    $mail->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = $smtp_port;
    $mail->CharSet    = 'UTF-8';

    $mail->SMTPOptions = [
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        ]
    ];

    // Remetente e destinatário
    $mail->setFrom($smtp_from, $smtp_from_name);
    $mail->addAddress($smtp_to);
    $mail->addReplyTo($email, $name);

    // Conteúdo do email
    $mail->isHTML(true);
    $mail->Subject = "Novo Pedido de Orçamento - Arts&Crafts";

    $mail->Body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #8b5e34; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #8b5e34; }
            .message-box { background: white; padding: 15px; border-left: 4px solid #8b5e34; margin-top: 10px; }
            .footer { text-align: center; padding: 15px; color: #666; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>Novo Pedido de Orçamento</h2>
            </div>
            <div class='content'>
                <div class='field'>
                    <span class='label'>Nome:</span> {$name}
                </div>
                <div class='field'>
                    <span class='label'>Email:</span> <a href='mailto:{$email}'>{$email}</a>
                </div>
                <div class='field'>
                    <span class='label'>Telefone:</span> {$phone}
                </div>
                <div class='field'>
                    <span class='label'>Mensagem:</span>
                    <div class='message-box'>{$message}</div>
                </div>" . ($image ? "
                <div class='field'>
                    <span class='label'>Imagem de Referência:</span><br>
                    <img src='{$image}' alt='{$imageName}' style='max-width: 100%; margin-top: 10px; border-radius: 8px;'>
                </div>" : "") . "
            </div>
            <div class='footer'>
                Enviado através do formulário do website Arts&Crafts<br>
                Data: " . date('d/m/Y H:i') . "
            </div>
        </div>
    </body>
    </html>";

    // Versão texto alternativa
    $mail->AltBody = "
NOVO PEDIDO DE ORÇAMENTO - Arts&Crafts
======================================
Nome: $name
Email: $email
Telefone: $phone

Mensagem:
$message

Data: " . date('d/m/Y H:i');

    // Enviar
    $mail->send();

    // Guardar log
    $log_file = __DIR__ . '/contact_log.txt';
    $log_entry = date('Y-m-d H:i:s') . " | $name | $email | $phone | ENVIADO\n";
    file_put_contents($log_file, $log_entry, FILE_APPEND | LOCK_EX);

    echo json_encode([
        'success' => true,
        'message' => 'Mensagem enviada com sucesso! Entraremos em contacto em breve.'
    ]);
} catch (\Exception $e) {
    // Log do erro
    $log_file = __DIR__ . '/contact_log.txt';
    $log_entry = date('Y-m-d H:i:s') . " | $name | $email | ERRO: {$mail->ErrorInfo}\n";
    file_put_contents($log_file, $log_entry, FILE_APPEND | LOCK_EX);

    echo json_encode([
        'error' => 'Erro ao enviar email. Por favor tente novamente ou contacte-nos directamente.',
        'debug' => $mail->ErrorInfo
    ]);
    http_response_code(500);
}
