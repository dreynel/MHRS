<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Brevo (Sendinblue) Transactional Email Service Handler
 * Official REST API v3 Integration (MySQL 8.0 / Native PHP)
 */

function getBrevoConfig(): array {
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $apiKey = getenv('BREVO_API_KEY') ?: '';
    $senderName = getenv('BREVO_SENDER_NAME') ?: 'ISAT U Dumangas Mini Hotel';
    $senderEmail = getenv('BREVO_SENDER_EMAIL') ?: 'clarkdaspe@gmail.com';

    // Parse .env if environment variable not directly present in $_ENV
    $envPath = __DIR__ . '/../.env';
    if (file_exists($envPath)) {
        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            $line = trim($line);
            if (empty($line) || $line[0] === '#') continue;
            if (strpos($line, '=') !== false) {
                list($key, $val) = explode('=', $line, 2);
                $key = trim($key);
                $val = trim($val, " \t\n\r\0\x0B\"'");
                if ($key === 'BREVO_API_KEY' && empty($apiKey)) $apiKey = $val;
                if ($key === 'BREVO_SENDER_NAME' && $senderName === 'ISAT U Dumangas Mini Hotel') $senderName = $val;
                if ($key === 'BREVO_SENDER_EMAIL' && $senderEmail === 'clarkdaspe@gmail.com') $senderEmail = $val;
            }
        }
    }

    $config = [
        'api_key'      => $apiKey,
        'sender_name'  => $senderName,
        'sender_email' => $senderEmail
    ];
    return $config;
}

/**
 * Dispatch transactional email through Brevo REST API v3
 */
function sendBrevoEmail(string $toEmail, string $toName, string $subject, string $htmlContent, string $textContent = ''): array {
    $cfg = getBrevoConfig();
    $apiKey = $cfg['api_key'];

    if (empty($apiKey)) {
        return [
            'success'     => false,
            'status_code' => 500,
            'error'       => 'Brevo API key is not configured in .env file.',
            'message_id'  => null
        ];
    }

    $payload = [
        'sender' => [
            'name'  => $cfg['sender_name'],
            'email' => $cfg['sender_email']
        ],
        'to' => [
            [
                'email' => $toEmail,
                'name'  => $toName ?: 'Guest'
            ]
        ],
        'subject'     => $subject,
        'htmlContent' => $htmlContent
    ];
    if (!empty($textContent)) {
        $payload['textContent'] = $textContent;
    }

    $ch = curl_init('https://api.brevo.com/v3/smtp/email');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'api-key: ' . $apiKey,
        'Content-Type: application/json',
        'Accept: application/json'
    ]);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    curl_setopt($ch, CURLOPT_TIMEOUT, 12);
    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 6);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // For local XAMPP environments

    $rawResponse = curl_exec($ch);
    $curlErr = curl_error($ch);
    $statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($rawResponse === false || !empty($curlErr)) {
        return [
            'success'     => false,
            'status_code' => 0,
            'error'       => 'cURL network error contacting Brevo: ' . $curlErr,
            'message_id'  => null
        ];
    }

    $decoded = json_decode($rawResponse, true);

    if ($statusCode === 201 || ($statusCode >= 200 && $statusCode < 300)) {
        return [
            'success'      => true,
            'status_code'  => $statusCode,
            'message_id'   => $decoded['messageId'] ?? null,
            'raw_response' => $rawResponse
        ];
    }

    $unrecognizedIp = false;
    $errorMessage = $decoded['message'] ?? 'Brevo API responded with error code ' . $statusCode;
    if (isset($decoded['code']) && $decoded['code'] === 'unauthorized' && strpos($errorMessage, 'unrecognised IP') !== false) {
        $unrecognizedIp = true;
    }

    return [
        'success'         => false,
        'status_code'     => $statusCode,
        'error'           => $errorMessage,
        'unrecognized_ip' => $unrecognizedIp,
        'raw_response'    => $rawResponse
    ];
}

/**
 * Send branded 6-digit OTP verification email for registration
 */
function sendOtpEmail(string $toEmail, string $toName, string $otpCode): array {
    $subject = "Your Verification Code: {$otpCode} - ISAT U Dumangas Mini Hotel";

    $html = '
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Email Verification</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
        .card { max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
        .header { background: #002855; padding: 28px 24px; text-align: center; color: #ffffff; }
        .header h1 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: 0.5px; }
        .header p { margin: 6px 0 0; font-size: 13px; opacity: 0.85; }
        .body { padding: 32px 28px; }
        .greeting { font-size: 16px; font-weight: 600; margin-bottom: 12px; }
        .msg { font-size: 14px; line-height: 1.6; color: #475569; margin-bottom: 24px; }
        .otp-box { background: #f1f5f9; border: 2px dashed #cbd5e1; border-radius: 10px; padding: 20px; text-align: center; margin: 24px 0; }
        .otp-label { font-size: 12px; text-transform: uppercase; font-weight: 700; letter-spacing: 1px; color: #64748b; margin-bottom: 8px; }
        .otp-code { font-family: "Courier New", Courier, monospace; font-size: 36px; font-weight: 800; letter-spacing: 10px; color: #002855; }
        .notice { font-size: 12px; color: #94a3b8; text-align: center; margin-top: 10px; }
        .footer { background: #f8fafc; padding: 20px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11px; color: #94a3b8; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1>ISAT U Mini Hotel & Residences</h1>
          <p>Iloilo Science and Technology University — Dumangas Campus</p>
        </div>
        <div class="body">
          <div class="greeting">Hello ' . htmlspecialchars($toName ?: 'Valued Guest') . ',</div>
          <div class="msg">
            Thank you for registering an account with the <strong>ISAT U Dumangas Mini Hotel Reservation System</strong>. 
            To complete your registration and confirm your room booking eligibility, please use the 6-digit verification code below:
          </div>
          <div class="otp-box">
            <div class="otp-label">One-Time Verification Code (OTP)</div>
            <div class="otp-code">' . htmlspecialchars($otpCode) . '</div>
            <div class="notice">Valid for 15 minutes. Never share this code with anyone.</div>
          </div>
          <div class="msg" style="font-size: 13px;">
            If you did not initiate this request, you can safely disregard this email.
          </div>
        </div>
        <div class="footer">
          &copy; ' . date('Y') . ' ISAT U Dumangas Campus Mini Hotel &bull; P.D. Monfort North, Dumangas, Iloilo 5006<br>
          This is an automated institutional service email powered by Brevo. Please do not reply directly.
        </div>
      </div>
    </body>
    </html>
    ';

    $text = "Your ISAT U Mini Hotel Verification Code is: {$otpCode}. It expires in 15 minutes.";

    return sendBrevoEmail($toEmail, $toName, $subject, $html, $text);
}
