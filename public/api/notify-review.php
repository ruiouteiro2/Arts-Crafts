<?php

/**
 * Notificação de Nova Avaliação - Arts&Crafts
 * Usando PHPMailer com SMTP
 */

require_once __DIR__ . '/phpmailer/PHPMailer.php';
require_once __DIR__ . '/phpmailer/SMTP.php';
require_once __DIR__ . '/phpmailer/Exception.php';

function sendReviewNotificationEmail($review)
{
    // Configurações SMTP
    $smtp_host = 'mail.artsecrafts.pt';
    $smtp_port = 465;
    $smtp_user = 'info@artsecrafts.pt';
    $smtp_pass = 'rod;(HxA{*49%*9E';
    $smtp_from = 'info@artsecrafts.pt';
    $smtp_from_name = 'Arts&Crafts Website';
    $smtp_to = 'info@artsecrafts.pt';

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

        $mail->setFrom($smtp_from, $smtp_from_name);
        $mail->addAddress($smtp_to);

        $mail->isHTML(true);
        $mail->Subject = "Nova Avaliação Recebida - Arts&Crafts";

        // Gerar estrelas
        $stars = str_repeat('★', $review['rating']) . str_repeat('☆', 5 - $review['rating']);
        $location = $review['location'] ?: 'Não indicada';

        $mail->Body = "
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #8b5e34; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
                .content { padding: 20px; background: #f9f9f9; }
                .field { margin-bottom: 15px; }
                .label { font-weight: bold; color: #8b5e34; }
                .review-box { background: white; padding: 15px; border-left: 4px solid #8b5e34; margin-top: 10px; }
                .stars { color: #f59e0b; font-size: 20px; }
                .footer { text-align: center; padding: 15px; color: #666; font-size: 12px; background: #f0f0f0; border-radius: 0 0 8px 8px; }
                .btn { display: inline-block; background: #8b5e34; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin-top: 15px; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <h2 style='margin: 0;'>Nova Avaliação Recebida</h2>
                    <p style='margin: 5px 0 0 0; opacity: 0.9;'>Pendente de aprovação</p>
                </div>
                <div class='content'>
                    <div class='field'>
                        <span class='label'>Cliente:</span> {$review['name']}
                    </div>
                    <div class='field'>
                        <span class='label'>Localização:</span> {$location}
                    </div>
                    <div class='field'>
                        <span class='label'>Classificação:</span>
                        <span class='stars'>{$stars}</span>
                    </div>
                    <div class='field'>
                        <span class='label'>Comentário:</span>
                        <div class='review-box'>{$review['text']}</div>
                    </div>
                    <center>
                        <a href='https://artsecrafts.pt/admin' class='btn'>Ver no Painel de Administração</a>
                    </center>
                </div>
                <div class='footer'>
                    Recebido através do website Arts&Crafts<br>
                    Data: " . date('d/m/Y H:i') . "
                </div>
            </div>
        </body>
        </html>";

        $mail->AltBody = "
NOVA AVALIAÇÃO RECEBIDA - Arts&Crafts
=====================================
Cliente: {$review['name']}
Localização: {$location}
Classificação: {$stars}

Comentário:
{$review['text']}

Esta avaliação está pendente de aprovação.
Aceda ao painel de administração para aprovar: https://artsecrafts.pt/admin

Data: " . date('d/m/Y H:i');

        $mail->send();
        return true;
    } catch (\Exception $e) {
        error_log('Erro ao enviar notificação de review: ' . $mail->ErrorInfo);
        return false;
    }
}
