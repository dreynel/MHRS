<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Dedicated Guest User Sign Up & Brevo Email OTP Verification Page (MySQL 8.0)
 */
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/config/session.php';
require_once __DIR__ . '/config/helpers.php';
require_once __DIR__ . '/config/mailer.php';

// Redirect target handling
$redirect = sanitizeString($_GET['redirect'] ?? ($_POST['redirect'] ?? ''));
$roomId = sanitizeString($_GET['room_id'] ?? ($_POST['room_id'] ?? ''));

// If guest is already authenticated, redirect
if (isGuestAuthenticated()) {
    if ($redirect === 'booking') {
        $target = 'index.php?action=book' . ($roomId ? '&room_id=' . urlencode($roomId) : '');
        header("Location: {$target}");
        exit;
    }
    header('Location: index.php');
    exit;
}

$errorMessage = '';
$successMessage = '';
$devOtpHint = '';

// Determine active step: 1 (Registration Details) or 2 (Brevo OTP Verification)
$currentStep = 1;
if (isset($_GET['step']) && $_GET['step'] === 'verify') {
    $currentStep = 2;
}

// Prefill values
$nameValue = '';
$emailValue = sanitizeString($_GET['email'] ?? '');
$phoneValue = '';
$affiliationValue = 'external';
$idTypeValue = '';
$idNumberValue = '';

if (!empty($_SESSION['mhrs_pending_reg'])) {
    $nameValue = $_SESSION['mhrs_pending_reg']['name'] ?? '';
    if (empty($emailValue)) $emailValue = $_SESSION['mhrs_pending_reg']['email'] ?? '';
    $phoneValue = preg_replace('/^\+63/', '', $_SESSION['mhrs_pending_reg']['phone'] ?? '');
    $affiliationValue = $_SESSION['mhrs_pending_reg']['affiliation'] ?? 'external';
    $idTypeValue = $_SESSION['mhrs_pending_reg']['id_type'] ?? '';
    $idNumberValue = $_SESSION['mhrs_pending_reg']['id_number'] ?? '';
}

if (isset($_GET['unverified']) && $_GET['unverified'] === '1') {
    $currentStep = 2;
    $errorMessage = 'Your account requires verification before signing in. A fresh 6-digit code was sent to your email via Brevo.';
}

// Handle Form Submissions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['form_action'] ?? 'send_otp';
    $pdo = getDatabaseConnection();

    if ($action === 'send_otp') {
        $name = sanitizeString($_POST['name'] ?? '');
        $email = strtolower(trim((string)($_POST['email'] ?? '')));
        $rawPhone = preg_replace('/[^0-9]/', '', (string)($_POST['phone'] ?? ''));
        $affiliation = sanitizeString($_POST['affiliation'] ?? 'external');
        $idType = sanitizeString($_POST['id_type'] ?? '');
        $idNumber = sanitizeString($_POST['id_number'] ?? '');
        $password = (string)($_POST['password'] ?? '');
        $confirmPassword = (string)($_POST['confirm_password'] ?? '');

        $nameValue = $name;
        $emailValue = $email;
        $phoneValue = $rawPhone;
        $affiliationValue = $affiliation;
        $idTypeValue = $idType;
        $idNumberValue = $idNumber;

        // Handle optional Valid ID upload during signup
        $validIdImage = $_SESSION['mhrs_pending_reg']['valid_id_image'] ?? null;
        if (isset($_FILES['valid_id']) && !empty($_FILES['valid_id']['tmp_name']) && $_FILES['valid_id']['error'] === UPLOAD_ERR_OK) {
            if ($_FILES['valid_id']['size'] > 5 * 1024 * 1024) {
                $errorMessage = 'Valid ID file must be 5MB or smaller.';
            } else {
                $ext = strtolower(pathinfo($_FILES['valid_id']['name'], PATHINFO_EXTENSION));
                if (!in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'pdf'], true)) {
                    $errorMessage = 'Valid ID must be a JPG, PNG, WEBP, or PDF file.';
                } else {
                    $idUploadDir = __DIR__ . '/uploads/ids';
                    if (!is_dir($idUploadDir)) {
                        @mkdir($idUploadDir, 0777, true);
                    }
                    $safeEmail = preg_replace('/[^a-zA-Z0-9_-]/', '', explode('@', $email)[0] ?: 'guest');
                    $newIdName = "id_reg_{$safeEmail}_" . time() . '.' . $ext;
                    if (move_uploaded_file($_FILES['valid_id']['tmp_name'], $idUploadDir . '/' . $newIdName)) {
                        $validIdImage = 'uploads/ids/' . $newIdName;
                    }
                }
            }
        }

        // Validation
        if (!empty($errorMessage)) {
            // Preserve upload validation error
        } elseif (empty($name) || empty($email) || empty($rawPhone) || empty($password)) {
            $errorMessage = 'Please complete all required fields.';
        } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errorMessage = 'Please enter a valid email address.';
        } elseif (strlen($rawPhone) !== 10 || !str_starts_with($rawPhone, '9')) {
            $errorMessage = 'Please enter a valid 10-digit mobile number starting with 9 (e.g. 9077888705).';
        } elseif (strlen($password) < 6) {
            $errorMessage = 'Password must be at least 6 characters in length.';
        } elseif ($password !== $confirmPassword) {
            $errorMessage = 'Passwords do not match. Please re-enter.';
        } else {
            // Check if email already registered and verified
            $checkStmt = $pdo->prepare("SELECT id, is_verified FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1");
            $checkStmt->execute([$email]);
            $existing = $checkStmt->fetch();

            if ($existing && (int)$existing['is_verified'] === 1) {
                $errorMessage = 'An account with this email address already exists. Please sign in instead.';
            } else {
                // Generate 6-digit numeric OTP code
                $otpCode = (string)random_int(100000, 999999);
                $expiresAt = date('Y-m-d H:i:s', strtotime('+15 minutes'));

                $otpStmt = $pdo->prepare("INSERT INTO user_otps (email, otp_code, purpose, expires_at) VALUES (?, ?, 'registration', ?)");
                $otpStmt->execute([$email, $otpCode, $expiresAt]);

                $affiliationLabels = [
                    'student'  => 'ISATU Student',
                    'faculty'  => 'ISATU Faculty / Staff',
                    'alumni'   => 'ISATU Alumni',
                    'senior'   => 'Senior Citizen',
                    'pwd'      => 'Person with Disability (PWD)',
                    'external' => 'External Visitor / Guest'
                ];

                $_SESSION['mhrs_pending_reg'] = [
                    'name'              => $name,
                    'email'             => $email,
                    'phone'             => '+63' . $rawPhone,
                    'affiliation'       => $affiliation,
                    'affiliation_label' => $affiliationLabels[$affiliation] ?? 'External Visitor / Guest',
                    'id_type'           => $idType ?: null,
                    'id_number'         => $idNumber ?: null,
                    'valid_id_image'    => $validIdImage ?: null,
                    'password_hash'     => password_hash($password, PASSWORD_BCRYPT),
                    'timestamp'         => time()
                ];

                // Dispatch email via Brevo
                $dispatch = sendOtpEmail($email, $otpCode, $name);
                if (!$dispatch['success'] && !empty($dispatch['dev_otp'])) {
                    $devOtpHint = $dispatch['dev_otp'];
                }

                $currentStep = 2;
                $successMessage = "A 6-digit verification code has been dispatched to {$email} via Brevo Email Service.";
            }
        }
    } elseif ($action === 'verify_otp') {
        $email = strtolower(trim((string)($_POST['email'] ?? ($emailValue ?: ''))));
        $otp = preg_replace('/[^0-9]/', '', (string)($_POST['otp_code'] ?? ''));
        $currentStep = 2;

        if (empty($email) && !empty($_SESSION['mhrs_pending_reg']['email'])) {
            $email = strtolower(trim($_SESSION['mhrs_pending_reg']['email']));
        }

        if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errorMessage = 'Invalid email address. Please return to Step 1 and provide a valid email.';
        } elseif (strlen($otp) !== 6) {
            $errorMessage = 'Please enter the complete 6-digit numeric verification code.';
        } else {
            // Verify OTP in database
            $otpCheck = $pdo->prepare("
                SELECT * FROM user_otps 
                WHERE LOWER(email) = LOWER(?) 
                  AND otp_code = ? 
                  AND is_used = 0 
                  AND expires_at >= NOW()
                ORDER BY id DESC 
                LIMIT 1
            ");
            $otpCheck->execute([$email, $otp]);
            $record = $otpCheck->fetch();

            if (!$record) {
                $errorMessage = 'The verification code entered is invalid, already used, or expired. Please check and try again.';
            } else {
                // Mark OTP used
                $pdo->prepare("UPDATE user_otps SET is_used = 1 WHERE id = ?")->execute([$record['id']]);

                $pending = $_SESSION['mhrs_pending_reg'] ?? [];
                $name = $pending['name'] ?? 'Guest User';
                $phone = $pending['phone'] ?? '+639000000000';
                $affiliation = $pending['affiliation'] ?? 'external';
                $affiliationLabel = $pending['affiliation_label'] ?? 'External Visitor / Guest';
                $idType = $pending['id_type'] ?? null;
                $idNumber = $pending['id_number'] ?? null;
                $validIdImage = $pending['valid_id_image'] ?? null;
                $passwordHash = $pending['password_hash'] ?? password_hash('Guest123!', PASSWORD_BCRYPT);

                // Insert or activate in users table
                $userCheck = $pdo->prepare("SELECT id FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1");
                $userCheck->execute([$email]);
                $userFound = $userCheck->fetch();

                if ($userFound) {
                    $upd = $pdo->prepare("
                        UPDATE users 
                        SET name = ?, phone = ?, password = ?, affiliation = ?, affiliation_label = ?,
                            id_type = COALESCE(?, id_type), id_number = COALESCE(?, id_number), valid_id_image = COALESCE(?, valid_id_image),
                            is_verified = 1, status = 'Active', updated_at = NOW()
                        WHERE id = ?
                    ");
                    $upd->execute([$name, $phone, $passwordHash, $affiliation, $affiliationLabel, $idType, $idNumber, $validIdImage, $userFound['id']]);
                    $userId = $userFound['id'];
                } else {
                    $ins = $pdo->prepare("
                        INSERT INTO users (name, email, phone, password, affiliation, affiliation_label, id_type, id_number, valid_id_image, is_verified, status, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'Active', NOW())
                    ");
                    $ins->execute([$name, $email, $phone, $passwordHash, $affiliation, $affiliationLabel, $idType, $idNumber, $validIdImage]);
                    $userId = $pdo->lastInsertId();
                }

                $fetchFinal = $pdo->prepare("SELECT * FROM users WHERE id = ? LIMIT 1");
                $fetchFinal->execute([$userId]);
                $finalUser = $fetchFinal->fetch();

                // Log in guest
                loginGuestUser($finalUser);
                unset($_SESSION['mhrs_pending_reg']);

                try {
                    logAuditAction(
                        $pdo,
                        "Guest account {$finalUser['name']} ({$finalUser['email']}) registered and verified email via Brevo OTP.",
                        "{$finalUser['name']} (Guest)",
                        'auth'
                    );
                } catch (Throwable $e) {}

                // Route to destination
                if ($redirect === 'booking') {
                    $target = 'index.php?action=book' . ($roomId ? '&room_id=' . urlencode($roomId) : '');
                    header("Location: {$target}");
                    exit;
                }

                header('Location: index.php?auth_success=1');
                exit;
            }
        }
    } elseif ($action === 'resend_otp') {
        $email = strtolower(trim((string)($_POST['email'] ?? ($emailValue ?: ''))));
        $currentStep = 2;

        if (empty($email) && !empty($_SESSION['mhrs_pending_reg']['email'])) {
            $email = strtolower(trim($_SESSION['mhrs_pending_reg']['email']));
        }

        if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errorMessage = 'Unable to resend OTP. Missing email address.';
        } else {
            $otpCode = (string)random_int(100000, 999999);
            $expiresAt = date('Y-m-d H:i:s', strtotime('+15 minutes'));

            $otpStmt = $pdo->prepare("INSERT INTO user_otps (email, otp_code, purpose, expires_at) VALUES (?, ?, 'registration', ?)");
            $otpStmt->execute([$email, $otpCode, $expiresAt]);

            $recipientName = $_SESSION['mhrs_pending_reg']['name'] ?? 'Guest';
            $dispatch = sendOtpEmail($email, $otpCode, $recipientName);
            if (!$dispatch['success'] && !empty($dispatch['dev_otp'])) {
                $devOtpHint = $dispatch['dev_otp'];
            }

            $successMessage = "A fresh 6-digit verification code has been dispatched to {$email} via Brevo Email Service.";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Create Guest Account | ISAT U Dumangas Campus Mini Hotel</title>
  
  <!-- Bootstrap 5.3.3 CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="images/logo.png">

  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  
  <!-- Custom CSS -->
  <link rel="stylesheet" href="css/custom.css?v=<?php echo file_exists(__DIR__ . '/css/custom.css') ? filemtime(__DIR__ . '/css/custom.css') : time(); ?>" />

  <style>
    body.auth-page {
      background: radial-gradient(circle at top right, rgba(0, 40, 85, 0.95), rgba(10, 25, 47, 0.98)),
                  url('images/deluxe_room_1.jpg') center/cover no-repeat fixed;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      color: #333;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    }
    .auth-card {
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
      border-radius: 1.25rem;
      backdrop-filter: blur(8px);
      background: #ffffff;
    }
    .auth-card-header {
      background: linear-gradient(135deg, #002855 0%, #001833 100%);
      border-bottom: 2px solid #D4AF37;
    }
    .btn-isatu-primary {
      background: linear-gradient(135deg, #002855 0%, #003366 100%);
      color: #ffffff;
      border: none;
      transition: all 0.2s ease-in-out;
    }
    .btn-isatu-primary:hover {
      background: linear-gradient(135deg, #001833 0%, #002855 100%);
      color: #D4AF37;
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(0, 40, 85, 0.3);
    }
    .form-control:focus, .form-select:focus {
      border-color: #002855;
      box-shadow: 0 0 0 0.2rem rgba(0, 40, 85, 0.15);
    }
    .otp-input {
      letter-spacing: 0.35em;
      font-size: 1.5rem;
      font-weight: 700;
    }
  </style>
</head>
<body class="auth-page p-3">

  <!-- Header Navigation -->
  <header class="container-md py-3 text-white">
    <div class="d-flex justify-content-between align-items-center">
      <a href="index.php" class="d-flex align-items-center gap-3 text-decoration-none text-white">
        <img src="images/logo.png" alt="ISAT U Logo" class="rounded-circle shadow border border-2 border-warning bg-white p-0.5" style="width: 44px; height: 44px; object-fit: contain;">
        <div>
          <span class="fw-bold fs-6 text-white d-block">ISAT U Dumangas Campus</span>
          <span class="small fw-semibold text-warning text-uppercase" style="font-size: 0.68rem; letter-spacing: 0.08em;">Mini Hotel Reservation System</span>
        </div>
      </a>

      <div class="d-flex align-items-center gap-2">
        <a href="login.php<?php echo $redirect ? '?redirect=' . urlencode($redirect) . ($roomId ? '&room_id=' . urlencode($roomId) : '') : ''; ?>" class="btn btn-outline-light btn-sm rounded-pill px-3 py-1.5 d-inline-flex align-items-center gap-1.5 shadow-xs" style="font-size: 0.78rem;">
          <i data-lucide="log-in" style="width: 14px; height: 14px;"></i>
          <span>Login</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content Card -->
  <main class="container my-auto py-3">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-11 col-md-9 col-lg-6 col-xl-5">
        
        <!-- Booking Intent Advisory Banner -->
        <?php if ($redirect === 'booking'): ?>
          <div class="alert alert-warning border border-warning shadow-sm rounded-3 py-2.5 px-3 mb-3 d-flex align-items-center gap-2.5" style="font-size: 0.8rem;">
            <i data-lucide="shield-alert" style="width: 20px; height: 20px;" class="flex-shrink-0 text-warning-emphasis"></i>
            <div>
              <strong>Reservation Trapping:</strong> Please create and verify your account to complete your room booking at ISAT U Mini Hotel.
            </div>
          </div>
        <?php endif; ?>

        <!-- Error Feedback -->
        <?php if (!empty($errorMessage)): ?>
          <div class="alert alert-danger border border-danger shadow-sm rounded-3 py-2.5 px-3 mb-3 d-flex align-items-center gap-2" style="font-size: 0.8rem;">
            <i data-lucide="alert-triangle" style="width: 18px; height: 18px;" class="flex-shrink-0 text-danger"></i>
            <div><?php echo htmlspecialchars($errorMessage); ?></div>
          </div>
        <?php endif; ?>

        <!-- Success Feedback -->
        <?php if (!empty($successMessage)): ?>
          <div class="alert alert-success border border-success shadow-sm rounded-3 py-2.5 px-3 mb-3 d-flex align-items-center gap-2" style="font-size: 0.8rem;">
            <i data-lucide="check-circle" style="width: 18px; height: 18px;" class="flex-shrink-0 text-success"></i>
            <div><?php echo htmlspecialchars($successMessage); ?></div>
          </div>
        <?php endif; ?>

        <div class="card auth-card overflow-hidden">
          
          <!-- Card Header with Steps -->
          <div class="p-4 text-center text-white auth-card-header">
            <div class="d-inline-flex rounded-circle bg-white bg-opacity-15 p-2.5 mb-2 shadow-sm">
              <i data-lucide="<?php echo $currentStep === 1 ? 'user-plus' : 'mail-check'; ?>" style="width: 26px; height: 26px;" class="text-white"></i>
            </div>
            <div class="mb-1">
              <span class="badge bg-warning text-dark text-uppercase fw-bold px-2.5 py-0.5" style="font-size: 0.65rem; letter-spacing: 0.08em;">
                <?php echo $currentStep === 1 ? 'Step 1 of 2: Details' : 'Step 2 of 2: Verification'; ?>
              </span>
            </div>
            <h1 class="h5 fw-bold text-white mb-1">
              <?php echo $currentStep === 1 ? 'Guest Registration' : 'Verify Email Code'; ?>
            </h1>
            <p class="text-white-50 small mb-0" style="font-size: 0.78rem;">
              <?php echo $currentStep === 1 ? 'Enter your details to create your guest account' : 'Enter the 6-digit code sent to your email'; ?>
            </p>
          </div>

          <!-- Card Body -->
          <div class="p-4 bg-white">
            
            <?php if ($currentStep === 1): ?>
              <!-- STEP 1: REGISTRATION FORM -->
              <form method="POST" action="signup.php" id="step1Form" enctype="multipart/form-data">
                <input type="hidden" name="form_action" value="send_otp" />
                <input type="hidden" name="redirect" value="<?php echo htmlspecialchars($redirect); ?>" />
                <input type="hidden" name="room_id" value="<?php echo htmlspecialchars($roomId); ?>" />

                <!-- Full Name -->
                <div class="mb-2.5">
                  <label for="regName" class="form-label small fw-semibold text-secondary mb-1">Full Name *</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light border-end-0 text-muted"><i data-lucide="user" style="width: 14px; height: 14px;"></i></span>
                    <input 
                      type="text" 
                      id="regName" 
                      name="name" 
                      class="form-control border-start-0" 
                      placeholder="e.g. Maria Clara Santos" 
                      value="<?php echo htmlspecialchars($nameValue); ?>" 
                      required 
                      style="font-size: 0.85rem;" 
                      autofocus
                    />
                  </div>
                </div>

                <!-- Email Address -->
                <div class="mb-2.5">
                  <label for="regEmail" class="form-label small fw-semibold text-secondary mb-1">Email Address *</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light border-end-0 text-muted"><i data-lucide="mail" style="width: 14px; height: 14px;"></i></span>
                    <input 
                      type="email" 
                      id="regEmail" 
                      name="email" 
                      class="form-control border-start-0" 
                      placeholder="e.g. maria.santos@email.com" 
                      value="<?php echo htmlspecialchars($emailValue); ?>" 
                      required 
                      style="font-size: 0.85rem;" 
                    />
                  </div>
                  <div class="form-text text-muted" style="font-size: 0.68rem;">Brevo email service delivers a 6-digit verification code to this address.</div>
                </div>

                <!-- Phone & Affiliation Row -->
                <div class="row g-2 mb-2.5">
                  <div class="col-12 col-sm-6">
                    <label for="regPhone" class="form-label small fw-semibold text-secondary mb-1">Mobile Phone *</label>
                    <div class="input-group">
                      <span class="input-group-text bg-light border-end-0 fw-bold text-secondary px-2" style="font-size: 0.8rem;">+63</span>
                      <input 
                        type="tel" 
                        id="regPhone" 
                        name="phone" 
                        placeholder="9077888705" 
                        maxlength="10" 
                        class="form-control font-monospace border-start-0" 
                        inputmode="numeric" 
                        value="<?php echo htmlspecialchars($phoneValue); ?>" 
                        oninput="sanitizePhoneDigits(this)" 
                        required 
                        style="font-size: 0.85rem;" 
                      />
                    </div>
                  </div>

                  <div class="col-12 col-sm-6">
                    <label for="regAffiliation" class="form-label small fw-semibold text-secondary mb-1">Affiliation / Discount *</label>
                    <select id="regAffiliation" name="affiliation" class="form-select border rounded-2" style="font-size: 0.8rem;">
                      <option value="external" <?php echo $affiliationValue === 'external' ? 'selected' : ''; ?>>External Visitor (Standard)</option>
                      <option value="student" <?php echo $affiliationValue === 'student' ? 'selected' : ''; ?>>ISATU Student (20% Disc)</option>
                      <option value="faculty" <?php echo $affiliationValue === 'faculty' ? 'selected' : ''; ?>>ISATU Faculty/Staff (20% Disc)</option>
                      <option value="alumni" <?php echo $affiliationValue === 'alumni' ? 'selected' : ''; ?>>ISATU Alumni (10% Disc)</option>
                      <option value="senior" <?php echo $affiliationValue === 'senior' ? 'selected' : ''; ?>>Senior Citizen (20% Disc)</option>
                      <option value="pwd" <?php echo $affiliationValue === 'pwd' ? 'selected' : ''; ?>>PWD (20% Disc)</option>
                    </select>
                  </div>
                </div>

                <!-- Customer Identification (Valid ID) -->
                <div class="p-2.5 bg-light border rounded-3 mb-2.5">
                  <div class="small fw-semibold text-secondary mb-2 d-flex align-items-center gap-1.5" style="font-size: 0.78rem;">
                    <i data-lucide="id-card" style="width: 14px; height: 14px;"></i>
                    <span>Valid ID / Proof of Identity <span class="text-muted fw-normal">(auto-fills bookings)</span></span>
                  </div>
                  <div class="row g-2 mb-2">
                    <div class="col-12 col-sm-6">
                      <select id="regIdType" name="id_type" class="form-select form-select-sm border rounded-2" style="font-size: 0.78rem;">
                        <option value="">Select ID Type</option>
                        <option value="Student ID" <?php echo $idTypeValue === 'Student ID' ? 'selected' : ''; ?>>ISAT U Student ID</option>
                        <option value="Employee ID" <?php echo $idTypeValue === 'Employee ID' ? 'selected' : ''; ?>>ISAT U Employee ID</option>
                        <option value="National ID" <?php echo $idTypeValue === 'National ID' ? 'selected' : ''; ?>>Philippine National ID</option>
                        <option value="Driver's License" <?php echo $idTypeValue === "Driver's License" ? 'selected' : ''; ?>>Driver's License</option>
                        <option value="Passport" <?php echo $idTypeValue === 'Passport' ? 'selected' : ''; ?>>Passport</option>
                        <option value="Senior / PWD ID" <?php echo $idTypeValue === 'Senior / PWD ID' ? 'selected' : ''; ?>>Senior / PWD ID</option>
                        <option value="Other Government ID" <?php echo $idTypeValue === 'Other Government ID' ? 'selected' : ''; ?>>Other Government ID</option>
                      </select>
                    </div>
                    <div class="col-12 col-sm-6">
                      <input type="text" id="regIdNumber" name="id_number" class="form-control form-control-sm border rounded-2" placeholder="ID Number (optional)" value="<?php echo htmlspecialchars($idNumberValue); ?>" style="font-size: 0.78rem;" />
                    </div>
                  </div>
                  <input type="file" id="regValidId" name="valid_id" accept=".jpg,.jpeg,.png,.webp,.pdf" class="form-control form-control-sm" style="font-size: 0.76rem;" />
                  <div class="form-text text-muted" style="font-size: 0.66rem;">JPG, PNG, WEBP, or PDF (max 5MB). Required before confirming a booking.</div>
                </div>

                <!-- Password Row -->
                <div class="row g-2 mb-3">
                  <div class="col-12 col-sm-6">
                    <label for="regPassword" class="form-label small fw-semibold text-secondary mb-1">Password *</label>
                    <input 
                      type="password" 
                      id="regPassword" 
                      name="password" 
                      class="form-control border rounded-2" 
                      placeholder="Min. 6 chars" 
                      minlength="6" 
                      required 
                      style="font-size: 0.85rem;" 
                    />
                  </div>
                  <div class="col-12 col-sm-6">
                    <label for="regConfirmPassword" class="form-label small fw-semibold text-secondary mb-1">Confirm Password *</label>
                    <input 
                      type="password" 
                      id="regConfirmPassword" 
                      name="confirm_password" 
                      class="form-control border rounded-2" 
                      placeholder="Re-type password" 
                      minlength="6" 
                      required 
                      style="font-size: 0.85rem;" 
                    />
                  </div>
                </div>

                <!-- Submit Button -->
                <button type="submit" class="btn btn-isatu-primary w-100 rounded-3 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2 shadow-sm mb-3" style="font-size: 0.85rem;">
                  <span>Continue</span>
                  <i data-lucide="arrow-right" style="width: 15px; height: 15px;"></i>
                </button>

                <!-- Link to Login -->
                <div class="text-center pt-3 border-top">
                  <span class="small text-secondary" style="font-size: 0.78rem;">Already have an account?</span>
                  <a href="login.php<?php echo $redirect ? '?redirect=' . urlencode($redirect) . ($roomId ? '&room_id=' . urlencode($roomId) : '') : ''; ?>" class="fw-bold text-decoration-none small ms-1" style="font-size: 0.78rem; color: #002855;">
                    Login
                  </a>
                </div>
              </form>

            <?php else: ?>
              <!-- STEP 2: BREVO EMAIL OTP VERIFICATION FORM -->
              <div class="text-center mb-3">
                <div class="rounded-circle bg-primary-subtle text-primary p-3 d-inline-flex align-items-center justify-content-center mb-2 shadow-xs" style="width: 52px; height: 52px;">
                  <i data-lucide="mail-open" style="width: 26px; height: 26px;"></i>
                </div>
                <h2 class="h6 fw-bold text-dark mb-1">Enter 6-Digit Verification Code</h2>
                <p class="text-secondary small mb-1" style="font-size: 0.78rem;">
                  A one-time password has been sent to:<br>
                  <strong class="text-dark font-monospace"><?php echo htmlspecialchars($emailValue); ?></strong>
                </p>
                <span class="badge bg-light text-secondary border px-2 py-0.5 rounded-pill" style="font-size: 0.65rem;">
                  <i data-lucide="send" style="width: 10px; height: 10px;" class="inline me-0.5"></i> Powered by Brevo Email Service
                </span>
                <?php if (!empty($devOtpHint)): ?>
                  <div class="mt-2 p-2 bg-light border border-warning rounded small text-dark" style="font-size: 0.75rem;">
                    <strong>Presentation Demo Mode OTP:</strong> <code class="fw-bold fs-6 text-primary"><?php echo htmlspecialchars($devOtpHint); ?></code>
                  </div>
                <?php endif; ?>
              </div>

              <form method="POST" action="signup.php">
                <input type="hidden" name="form_action" value="verify_otp" />
                <input type="hidden" name="email" value="<?php echo htmlspecialchars($emailValue); ?>" />
                <input type="hidden" name="redirect" value="<?php echo htmlspecialchars($redirect); ?>" />
                <input type="hidden" name="room_id" value="<?php echo htmlspecialchars($roomId); ?>" />

                <!-- OTP Input -->
                <div class="mb-3 text-center">
                  <label for="otpCodeInput" class="form-label small fw-bold text-uppercase text-secondary mb-1" style="font-size: 0.72rem; letter-spacing: 0.05em;">Verification Code (OTP)</label>
                  <input 
                    type="text" 
                    id="otpCodeInput" 
                    name="otp_code" 
                    class="form-control text-center font-monospace fw-bold otp-input py-2 rounded-3 border-2 border-primary" 
                    placeholder="123456" 
                    maxlength="6" 
                    pattern="[0-9]{6}" 
                    inputmode="numeric" 
                    autocomplete="one-time-code" 
                    required 
                    autofocus 
                  />
                  <div class="form-text text-muted mt-1.5" style="font-size: 0.7rem;">Code is valid for 15 minutes. Check your Spam folder if not in Inbox.</div>
                </div>

                <!-- Resend Row -->
                <div class="d-flex justify-content-between align-items-center mb-3 px-1 small" style="font-size: 0.75rem;">
                  <span class="text-muted">Didn't receive code?</span>
                  <button type="button" id="btnResendTimer" onclick="submitResendForm()" class="btn btn-link p-0 text-decoration-none fw-semibold" style="font-size: 0.75rem; color: #002855;" disabled>
                    Resend in <span id="resendCountdown">30</span>s
                  </button>
                </div>

                <!-- Verify Button -->
                <button type="submit" class="btn btn-success w-100 rounded-3 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2 shadow-sm mb-3" style="font-size: 0.85rem;">
                  <i data-lucide="check-circle" style="width: 15px; height: 15px;"></i>
                  <span>Verify Code</span>
                </button>

                <!-- Back to Step 1 Button -->
                <div class="text-center pt-2 border-top">
                  <a href="signup.php<?php echo $redirect ? '?redirect=' . urlencode($redirect) . ($roomId ? '&room_id=' . urlencode($roomId) : '') : ''; ?>" class="text-secondary text-decoration-none small" style="font-size: 0.75rem;">
                    <i data-lucide="arrow-left" style="width: 12px; height: 12px;" class="inline me-0.5"></i> Back to Details
                  </a>
                </div>
              </form>

              <!-- Hidden form for Resend action -->
              <form id="resendForm" method="POST" action="signup.php" style="display: none;">
                <input type="hidden" name="form_action" value="resend_otp" />
                <input type="hidden" name="email" value="<?php echo htmlspecialchars($emailValue); ?>" />
                <input type="hidden" name="redirect" value="<?php echo htmlspecialchars($redirect); ?>" />
                <input type="hidden" name="room_id" value="<?php echo htmlspecialchars($roomId); ?>" />
              </form>
            <?php endif; ?>

          </div>
        </div>

      </div>
    </div>
  </main>

  <!-- Footer -->
  <footer class="container text-center py-2 text-white-50 small" style="font-size: 0.72rem;">
    &copy; <?php echo date('Y'); ?> Iloilo Science and Technology University - Dumangas Campus. All Rights Reserved.
  </footer>

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script>
    lucide.createIcons();

    function sanitizePhoneDigits(input) {
      input.value = input.value.replace(/[^0-9]/g, '');
      if (input.value.length > 10) {
        input.value = input.value.slice(0, 10);
      }
    }

    <?php if ($currentStep === 2): ?>
      // 30s Countdown timer for Resend button
      let countdown = 30;
      const resendBtn = document.getElementById('btnResendTimer');
      const timerSpan = document.getElementById('resendCountdown');

      const interval = setInterval(() => {
        countdown--;
        if (timerSpan) timerSpan.innerText = countdown;
        if (countdown <= 0) {
          clearInterval(interval);
          if (resendBtn) {
            resendBtn.disabled = false;
            resendBtn.innerHTML = '<i data-lucide="rotate-cw" style="width: 12px; height: 12px;" class="inline me-0.5"></i> Resend Code';
            lucide.createIcons();
          }
        }
      }, 1000);

      function submitResendForm() {
        document.getElementById('resendForm').submit();
      }
    <?php endif; ?>
  </script>
</body>
</html>
