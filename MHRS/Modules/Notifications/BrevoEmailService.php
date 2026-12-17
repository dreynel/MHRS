<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Brevo (Sendinblue) Transactional Email Notification Service
 * Supports Brevo REST API v3 and direct SMTP Relay fallback.
 */

class BrevoEmailService {
    private static function getEnvValue(string $key, string $default = ''): string {
        $val = getenv($key);
        if ($val !== false && $val !== '') {
            return $val;
        }

        static $envCache = null;
        if ($envCache === null) {
            $envCache = [];
            $envPath = dirname(__DIR__, 2) . '/.env';
            if (file_exists($envPath)) {
                $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
                foreach ($lines as $line) {
                    $line = trim($line);
                    if (empty($line) || $line[0] === '#') continue;
                    if (strpos($line, '=') !== false) {
                        list($k, $v) = explode('=', $line, 2);
                        $envCache[trim($k)] = trim($v, " \t\n\r\0\x0B\"'");
                    }
                }
            }
        }

        return $envCache[$key] ?? $default;
    }

    public static function getApiKey(): string {
        return self::getEnvValue('BREVO_API_KEY', '');
    }

    public static function getSenderName(): string {
        return self::getEnvValue('BREVO_SENDER_NAME', 'ISAT U Dumangas Mini Hotel');
    }

    public static function getSenderEmail(): string {
        return self::getEnvValue('BREVO_SENDER_EMAIL', 'clarkdaspe@gmail.com');
    }

    public static function getSmtpHost(): string {
        return self::getEnvValue('BREVO_SMTP_HOST', 'smtp-relay.brevo.com');
    }

    public static function getSmtpPort(): int {
        return (int)self::getEnvValue('BREVO_SMTP_PORT', '587');
    }

    public static function getSmtpLogin(): string {
        return self::getEnvValue('BREVO_SMTP_LOGIN', 'bfab6e001@smtp-brevo.com');
    }

    public static function getSmtpPassword(): string {
        return self::getEnvValue('BREVO_SMTP_PASSWORD', '');
    }

    public static function getAppUrl(): string {
        $configured = rtrim(self::getEnvValue('APP_URL', ''), '/');
        if ($configured !== '') {
            return $configured . '/';
        }
        if (!empty($_SERVER['HTTP_HOST'])) {
            $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
            return $scheme . '://' . $_SERVER['HTTP_HOST'] . '/MHRS/';
        }
        return 'http://localhost/MHRS/';
    }

    /**
     * Send email via Brevo REST API v3 (primary) with SMTP fallback
     */
    public static function sendEmail(string $toEmail, string $toName, string $subject, string $htmlContent): array {
        $toEmail = trim($toEmail);
        $toName = trim($toName) ?: 'Valued Guest';

        if (empty($toEmail) || !filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
            return [
                'success' => false,
                'error'   => "Invalid recipient email address: '{$toEmail}'"
            ];
        }

        $apiKey = self::getApiKey();
        $senderEmail = self::getSenderEmail();
        $senderName = self::getSenderName();

        // 1. Try Brevo REST API v3
        if (!empty($apiKey)) {
            $payload = [
                'sender' => [
                    'name'  => $senderName,
                    'email' => $senderEmail
                ],
                'to' => [
                    [
                        'name'  => $toName,
                        'email' => $toEmail
                    ]
                ],
                'subject'     => $subject,
                'htmlContent' => $htmlContent
            ];

            $ch = curl_init('https://api.brevo.com/v3/smtp/email');
            curl_setopt_array($ch, [
                CURLOPT_POST           => true,
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_HTTPHEADER     => [
                    'api-key: ' . $apiKey,
                    'Content-Type: application/json',
                    'Accept: application/json'
                ],
                CURLOPT_POSTFIELDS     => json_encode($payload),
                CURLOPT_TIMEOUT        => 12
            ]);

            $response = curl_exec($ch);
            $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            $curlError = curl_error($ch);
            curl_close($ch);

            if ($httpCode === 201 || $httpCode === 200) {
                $decoded = json_decode($response, true);
                return [
                    'success'   => true,
                    'service'   => 'brevo_api',
                    'messageId' => $decoded['messageId'] ?? null,
                    'response'  => $decoded
                ];
            }

            // Parse API error
            $errMessage = "Brevo API HTTP {$httpCode}: " . ($response ?: $curlError);
            $decodedErr = json_decode($response, true);
            if (isset($decodedErr['message'])) {
                $errMessage = "Brevo API: " . $decodedErr['message'];
            }

            // If IP error or 401, check if SMTP can be attempted
            $smtpPass = self::getSmtpPassword();
            if (!empty($smtpPass)) {
                $smtpRes = self::sendViaSmtp($toEmail, $toName, $subject, $htmlContent);
                if ($smtpRes['success']) {
                    return $smtpRes;
                }
            }

            return [
                'success' => false,
                'service' => 'brevo_api',
                'error'   => $errMessage,
                'raw'     => $response
            ];
        }

        return [
            'success' => false,
            'error'   => 'Brevo API key is not configured.'
        ];
    }

    /**
     * Fallback: Send email via Brevo SMTP Relay
     */
    private static function sendViaSmtp(string $toEmail, string $toName, string $subject, string $htmlContent): array {
        $host = self::getSmtpHost();
        $port = self::getSmtpPort();
        $user = self::getSmtpLogin();
        $pass = self::getSmtpPassword();
        $senderEmail = self::getSenderEmail();
        $senderName = self::getSenderName();

        $socket = @fsockopen($host, $port, $errno, $errstr, 10);
        if (!$socket) {
            return ['success' => false, 'service' => 'smtp', 'error' => "SMTP connection failed: $errstr ($errno)"];
        }

        $read = function($sock) {
            $data = '';
            while ($line = fgets($sock, 515)) {
                $data .= $line;
                if (substr($line, 3, 1) === ' ') break;
            }
            return $data;
        };

        $banner = $read($socket);
        fputs($socket, "EHLO localhost\r\n");
        $ehlo = $read($socket);

        fputs($socket, "STARTTLS\r\n");
        $starttls = $read($socket);

        if (!@stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($socket);
            return ['success' => false, 'service' => 'smtp', 'error' => 'Failed to negotiate STARTTLS encryption with Brevo SMTP'];
        }

        fputs($socket, "EHLO localhost\r\n");
        $ehloTls = $read($socket);

        fputs($socket, "AUTH LOGIN\r\n");
        $authResp = $read($socket);

        fputs($socket, base64_encode($user) . "\r\n");
        $userResp = $read($socket);

        fputs($socket, base64_encode($pass) . "\r\n");
        $passResp = $read($socket);

        if (strpos($passResp, '235') === false) {
            fputs($socket, "QUIT\r\n");
            fclose($socket);
            return ['success' => false, 'service' => 'smtp', 'error' => "Brevo SMTP Authentication rejected: " . trim($passResp)];
        }

        fputs($socket, "MAIL FROM:<{$senderEmail}>\r\n");
        $fromResp = $read($socket);

        fputs($socket, "RCPT TO:<{$toEmail}>\r\n");
        $rcptResp = $read($socket);

        fputs($socket, "DATA\r\n");
        $dataResp = $read($socket);

        $headers = [
            "From: {$senderName} <{$senderEmail}>",
            "To: {$toName} <{$toEmail}>",
            "Subject: {$subject}",
            "MIME-Version: 1.0",
            "Content-Type: text/html; charset=UTF-8"
        ];

        $emailBody = implode("\r\n", $headers) . "\r\n\r\n" . $htmlContent . "\r\n.\r\n";
        fputs($socket, $emailBody);
        $sendResp = $read($socket);

        fputs($socket, "QUIT\r\n");
        fclose($socket);

        if (strpos($sendResp, '250') !== false) {
            return ['success' => true, 'service' => 'smtp', 'response' => trim($sendResp)];
        }

        return ['success' => false, 'service' => 'smtp', 'error' => "SMTP send failed: " . trim($sendResp)];
    }

    /**
     * Dispatch Reservation Approval Email to Guest
     */
    public static function sendReservationApproved(array $res): array {
        $toEmail = $res['email'] ?? '';
        $guestName = $res['guest_name'] ?? 'Guest';
        $refCode = $res['ref_code'] ?? 'ISATU-MH-2026';
        $roomName = $res['room_name'] ?? 'Mini Hotel Room';
        $checkIn = $res['check_in'] ?? '';
        $checkOut = $res['check_out'] ?? '';
        $nights = (int)($res['total_nights'] ?? 1);
        $adults = (int)($res['guests_count'] ?? 1);
        $kids = (int)($res['kids_count'] ?? 0);
        $totalAmount = (float)($res['total_amount'] ?? 0);
        $amountPaid = (float)($res['amount_paid'] ?? 0);
        $balance = (float)($res['balance'] ?? 0);
        $affiliation = $res['affiliation_label'] ?? 'General Visitor';

        $kidsBadge = $kids > 0 ? " + {$kids} Kid(s) (&lt;5yo Free)" : "";
        $occupancyText = "{$adults} Adult(s){$kidsBadge}";

        $subject = "Reservation Confirmed: {$roomName} — Ref {$refCode}";

        $html = "
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset='utf-8'>
          <meta name='viewport' content='width=device-width, initial-scale=1.0'>
          <title>Reservation Confirmed</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px; color: #1e293b; }
            .container { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
            .header { background: linear-gradient(135deg, #1A365D 0%, #0F172A 100%); color: #ffffff; padding: 32px 28px; text-align: center; border-bottom: 3px solid #D69E2E; }
            .header h1 { margin: 0 0 6px; font-size: 22px; font-weight: 800; letter-spacing: -0.01em; color: #ffffff; }
            .header p { margin: 0; color: #cbd5e1; font-size: 13px; }
            .badge-approved { display: inline-block; background-color: #10B981; color: #ffffff; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 14px; }
            .content { padding: 28px; }
            .greeting { font-size: 16px; font-weight: 600; margin-bottom: 12px; color: #0f172a; }
            .intro-text { font-size: 14px; line-height: 1.6; color: #475569; margin-bottom: 24px; }
            .card { background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; margin-bottom: 24px; }
            .card-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 14px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }
            .table-details { width: 100%; border-collapse: collapse; font-size: 14px; }
            .table-details td { padding: 8px 0; border-bottom: 1px solid #f1f5f9; }
            .table-details td.label { color: #64748b; width: 42%; font-weight: 500; }
            .table-details td.value { color: #0f172a; font-weight: 700; text-align: right; }
            .ref-box { background: #eff6ff; border: 1px dashed #3b82f6; border-radius: 8px; padding: 12px; text-align: center; margin-bottom: 20px; }
            .ref-label { font-size: 11px; text-transform: uppercase; color: #3b82f6; font-weight: 700; letter-spacing: 0.05em; }
            .ref-code { font-size: 20px; font-family: monospace; font-weight: 800; color: #1d4ed8; margin-top: 2px; }
            .notice-box { background-color: #fefce8; border-left: 4px solid #eab308; padding: 14px 16px; border-radius: 6px; font-size: 13px; line-height: 1.5; color: #713f12; margin-bottom: 24px; }
            .footer { background-color: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; line-height: 1.5; }
            .footer strong { color: #475569; }
          </style>
        </head>
        <body>
          <div class='container'>
            <div class='header'>
              <h1>ISAT U Dumangas Campus</h1>
              <p>Hospitality Management & Academic Lodging Mini Hotel</p>
              <div class='badge-approved'>✓ Reservation Approved & Confirmed</div>
            </div>

            <div class='content'>
              <div class='greeting'>Dear {$guestName},</div>
              <p class='intro-text'>
                Great news! Your room reservation at the <strong>ISAT U Dumangas Campus Mini Hotel</strong> has been officially verified and approved by our Front Desk reception. Your accommodation is now guaranteed.
              </p>

              <div class='ref-box'>
                <div class='ref-label'>Official Booking Reference Code</div>
                <div class='ref-code'>{$refCode}</div>
              </div>

              <div class='card'>
                <div class='card-title'>Accommodation Summary</div>
                <table class='table-details'>
                  <tr>
                    <td class='label'>Reserved Room:</td>
                    <td class='value'>{$roomName}</td>
                  </tr>
                  <tr>
                    <td class='label'>Check-in Date:</td>
                    <td class='value' style='color: #10b981;'>{$checkIn} (from 2:00 PM)</td>
                  </tr>
                  <tr>
                    <td class='label'>Check-out Date:</td>
                    <td class='value' style='color: #f59e0b;'>{$checkOut} (until 12:00 PM)</td>
                  </tr>
                  <tr>
                    <td class='label'>Duration of Stay:</td>
                    <td class='value'>{$nights} Night(s)</td>
                  </tr>
                  <tr>
                    <td class='label'>Guest Occupancy:</td>
                    <td class='value'>{$occupancyText}</td>
                  </tr>
                  <tr>
                    <td class='label'>Affiliation / Rate:</td>
                    <td class='value'>{$affiliation}</td>
                  </tr>
                  <tr>
                    <td class='label'>Total Accommodation Folio:</td>
                    <td class='value'>₱" . number_format($totalAmount, 2) . "</td>
                  </tr>
                  <tr>
                    <td class='label'>Amount Paid (Verified):</td>
                    <td class='value' style='color: #10b981;'>₱" . number_format($amountPaid, 2) . "</td>
                  </tr>
                  <tr>
                    <td class='label'>Remaining Balance on Arrival:</td>
                    <td class='value' style='color: " . ($balance > 0 ? "#ea580c" : "#10b981") . ";'>₱" . number_format($balance, 2) . "</td>
                  </tr>
                </table>
              </div>

              <div class='notice-box'>
                <strong>Check-in Instructions & Reminders:</strong><br>
                • Please present a valid government-issued photo ID upon check-in.<br>
                • If registered under an ISAT U privilege discount (Student/Faculty/Alumni), please present your official ISAT U ID.<br>
                • Standard Front Desk check-in begins at <strong>2:00 PM</strong>, and check-out is by <strong>12:00 PM</strong>.<br>
                • Minors under 5 years old stay completely free of charge.
              </div>

              <p style='font-size: 13px; color: #64748b; margin: 0;'>
                Need assistance or plan to arrive late? Simply reply to this email or contact our Front Desk desk directly.
              </p>
            </div>

            <div class='footer'>
              <strong>ISAT U Dumangas Campus Mini Hotel</strong><br>
              Iloilo Science and Technology University — Dumangas Campus, Iloilo, Philippines<br>
              Automated Campus Hospitality Service • Powered by Brevo Transactional Email
            </div>
          </div>
        </body>
        </html>
        ";

        return self::sendEmail($toEmail, $guestName, $subject, $html);
    }

    /**
     * Dispatch Reservation Declined Email to Guest
     */
    public static function sendReservationDeclined(array $res, string $reason = ''): array {
        $toEmail = $res['email'] ?? '';
        $guestName = $res['guest_name'] ?? 'Guest';
        $refCode = $res['ref_code'] ?? 'ISATU-MH-2026';
        $roomName = $res['room_name'] ?? 'Mini Hotel Room';
        $checkIn = $res['check_in'] ?? '';
        $checkOut = $res['check_out'] ?? '';

        $subject = "Reservation Notice: {$roomName} — Ref {$refCode}";

        $reasonText = !empty($reason)
            ? htmlspecialchars($reason)
            : "Under the campus hotel's First-Come, First-Served policy, another guest completed verified payment for this room for the requested dates, or payment verification could not be validated.";

        $html = "
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset='utf-8'>
          <meta name='viewport' content='width=device-width, initial-scale=1.0'>
          <title>Reservation Declined</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px; color: #1e293b; }
            .container { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
            .header { background: linear-gradient(135deg, #1A365D 0%, #0F172A 100%); color: #ffffff; padding: 32px 28px; text-align: center; border-bottom: 3px solid #ef4444; }
            .header h1 { margin: 0 0 6px; font-size: 22px; font-weight: 800; color: #ffffff; }
            .header p { margin: 0; color: #cbd5e1; font-size: 13px; }
            .badge-declined { display: inline-block; background-color: #ef4444; color: #ffffff; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 14px; }
            .content { padding: 28px; }
            .greeting { font-size: 16px; font-weight: 600; margin-bottom: 12px; color: #0f172a; }
            .intro-text { font-size: 14px; line-height: 1.6; color: #475569; margin-bottom: 20px; }
            .card { background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 10px; padding: 18px; margin-bottom: 24px; }
            .card-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #991b1b; margin-bottom: 10px; }
            .reason-box { font-size: 13px; color: #7f1d1d; line-height: 1.5; }
            .table-details { width: 100%; border-collapse: collapse; font-size: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; margin-bottom: 20px; }
            .table-details td { padding: 8px 12px; border-bottom: 1px solid #f1f5f9; }
            .table-details td.label { color: #64748b; width: 40%; font-weight: 500; }
            .table-details td.value { color: #0f172a; font-weight: 700; text-align: right; }
            .footer { background-color: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; line-height: 1.5; }
            .btn-rebook { display: inline-block; background-color: #1A365D; color: #ffffff !important; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: 700; font-size: 13px; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class='container'>
            <div class='header'>
              <h1>ISAT U Dumangas Campus</h1>
              <p>Hospitality Management & Academic Lodging Mini Hotel</p>
              <div class='badge-declined'>Reservation Status: Declined</div>
            </div>

            <div class='content'>
              <div class='greeting'>Dear {$guestName},</div>
              <p class='intro-text'>
                Thank you for your interest in the ISAT U Dumangas Campus Mini Hotel. We regret to inform you that we are unable to confirm your booking for Reference <strong>{$refCode}</strong>.
              </p>

              <div class='card'>
                <div class='card-title'>Reason for Reservation Update</div>
                <div class='reason-box'>{$reasonText}</div>
              </div>

              <table class='table-details'>
                <tr>
                  <td class='label'>Booking Reference:</td>
                  <td class='value'>{$refCode}</td>
                </tr>
                <tr>
                  <td class='label'>Requested Room:</td>
                  <td class='value'>{$roomName}</td>
                </tr>
                <tr>
                  <td class='label'>Requested Dates:</td>
                  <td class='value'>{$checkIn} to {$checkOut}</td>
                </tr>
              </table>

              <p class='intro-text'>
                We welcome you to check our live availability calendar for alternative dates or explore other available room options at our campus mini hotel.
              </p>

              <div style='text-align: center; margin: 24px 0 10px;'>
                <a href='" . htmlspecialchars(self::getAppUrl(), ENT_QUOTES, 'UTF-8') . "' class='btn-rebook'>View Available Rooms & Dates</a>
              </div>
            </div>

            <div class='footer'>
              <strong>ISAT U Dumangas Campus Mini Hotel</strong><br>
              Iloilo Science and Technology University — Dumangas Campus, Iloilo, Philippines<br>
              Front Desk Hospitality Support • Powered by Brevo Transactional Email
            </div>
          </div>
        </body>
        </html>
        ";

        return self::sendEmail($toEmail, $guestName, $subject, $html);
    }
}
