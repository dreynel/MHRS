<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Dedicated Guest User Sign In Page (MySQL 8.0)
 * Allows verified guests to sign in and seamlessly proceed to bookings.
 */
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/config/session.php';
require_once __DIR__ . '/config/helpers.php';
require_once __DIR__ . '/config/mailer.php';

// Redirect target handling
$redirect = sanitizeString($_GET['redirect'] ?? ($_POST['redirect'] ?? ''));
$roomId = sanitizeString($_GET['room_id'] ?? ($_POST['room_id'] ?? ''));

// If guest is already authenticated, redirect to destination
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
$emailValue = '';

// Check if redirected from unverified signup
if (isset($_GET['registered']) && $_GET['registered'] === '1') {
    $successMessage = 'Your account has been verified successfully! Please sign in with your credentials.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = strtolower(trim((string)($_POST['email'] ?? '')));
    $password = (string)($_POST['password'] ?? '');
    $emailValue = $email;

    if (empty($email) || empty($password)) {
        $errorMessage = 'Please enter both your email address and password.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errorMessage = 'Please enter a valid email address.';
    } else {
        try {
            $pdo = getDatabaseConnection();
            $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1");
            $stmt->execute([$email]);
            $user = $stmt->fetch();

            if (!$user) {
                $errorMessage = 'No registered guest account found with this email. Please sign up first.';
            } elseif (!password_verify($password, $user['password'])) {
                $errorMessage = 'Incorrect password. Please verify your credentials and try again.';
            } elseif ((int)$user['is_verified'] !== 1) {
                // Account exists but is unverified; dispatch a fresh OTP and route to signup verify step
                $otpCode = (string)random_int(100000, 999999);
                $expiresAt = date('Y-m-d H:i:s', strtotime('+15 minutes'));

                $otpStmt = $pdo->prepare("INSERT INTO user_otps (email, otp_code, purpose, expires_at) VALUES (?, ?, 'registration', ?)");
                $otpStmt->execute([$user['email'], $otpCode, $expiresAt]);

                sendOtpEmail($user['email'], $otpCode, $user['name']);

                $_SESSION['mhrs_pending_reg'] = [
                    'email' => $user['email'],
                    'name' => $user['name'],
                    'phone' => $user['phone'],
                    'affiliation' => $user['affiliation'],
                    'affiliation_label' => $user['affiliation_label']
                ];

                $verifyUrl = 'signup.php?step=verify&email=' . urlencode($user['email']) . '&unverified=1';
                if ($redirect) $verifyUrl .= '&redirect=' . urlencode($redirect);
                if ($roomId) $verifyUrl .= '&room_id=' . urlencode($roomId);

                header("Location: {$verifyUrl}");
                exit;
            } else {
                // Successfully authenticated
                loginGuestUser($user);

                try {
                    logAuditAction(
                        $pdo,
                        "Guest {$user['name']} ({$user['email']}) signed in to client portal.",
                        "{$user['name']} (Guest)",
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
        } catch (Throwable $e) {
            $errorMessage = 'An error occurred while connecting to the database: ' . $e->getMessage();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Guest Sign In | ISAT U Dumangas Campus Mini Hotel</title>
  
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
        <a href="index.php" class="btn btn-outline-light btn-sm rounded-pill px-3 py-1.5 d-inline-flex align-items-center gap-1.5 shadow-xs" style="font-size: 0.78rem;">
          <i data-lucide="home" style="width: 14px; height: 14px;"></i>
          <span>Home</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content Card -->
  <main class="container my-auto py-3">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
        
        <!-- Booking Intent Advisory Banner -->
        <?php if ($redirect === 'booking'): ?>
          <div class="alert alert-warning border border-warning shadow-sm rounded-3 py-2.5 px-3 mb-3 d-flex align-items-center gap-2.5" style="font-size: 0.8rem;">
            <i data-lucide="shield-alert" style="width: 20px; height: 20px;" class="flex-shrink-0 text-warning-emphasis"></i>
            <div>
              <strong>Reservation Trapping:</strong> Please sign in to finalize your selected accommodation booking.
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
          
          <!-- Card Header -->
          <div class="p-4 text-center text-white auth-card-header">
            <div class="d-inline-flex rounded-circle bg-white bg-opacity-15 p-3 mb-2 shadow-sm">
              <i data-lucide="user-check" style="width: 28px; height: 28px;" class="text-white"></i>
            </div>
            <div class="mb-1">
              <span class="badge bg-warning text-dark text-uppercase fw-bold px-2.5 py-0.5" style="font-size: 0.65rem; letter-spacing: 0.08em;">Guest Portal</span>
            </div>
            <h1 class="h5 fw-bold text-white mb-1">Guest Login</h1>
            <p class="text-white-50 small mb-0" style="font-size: 0.78rem;">Sign in to book and manage your room reservations</p>
          </div>

          <!-- Card Body / Form -->
          <div class="p-4 bg-white">
            <form method="POST" action="login.php">
              <input type="hidden" name="redirect" value="<?php echo htmlspecialchars($redirect); ?>" />
              <input type="hidden" name="room_id" value="<?php echo htmlspecialchars($roomId); ?>" />

              <!-- Email Field -->
              <div class="mb-3">
                <label for="loginEmail" class="form-label small fw-semibold text-secondary mb-1">Email Address *</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0 text-muted"><i data-lucide="mail" style="width: 14px; height: 14px;"></i></span>
                  <input 
                    type="email" 
                    id="loginEmail" 
                    name="email" 
                    class="form-control border-start-0" 
                    placeholder="name@email.com" 
                    value="<?php echo htmlspecialchars($emailValue); ?>" 
                    required 
                    autocomplete="username" 
                    style="font-size: 0.85rem;" 
                    autofocus
                  />
                </div>
              </div>

              <!-- Password Field -->
              <div class="mb-3">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <label for="loginPassword" class="form-label small fw-semibold text-secondary mb-0">Password *</label>
                </div>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0 text-muted"><i data-lucide="lock" style="width: 14px; height: 14px;"></i></span>
                  <input 
                    type="password" 
                    id="loginPassword" 
                    name="password" 
                    class="form-control border-start-0 border-end-0" 
                    placeholder="••••••••" 
                    required 
                    autocomplete="current-password" 
                    style="font-size: 0.85rem;" 
                  />
                  <button type="button" onclick="togglePasswordVisibility('loginPassword', this)" class="btn btn-light border border-start-0 text-muted px-2.5">
                    <i data-lucide="eye" style="width: 14px; height: 14px;"></i>
                  </button>
                </div>
              </div>

              <!-- Submit Button -->
              <button type="submit" class="btn btn-isatu-primary w-100 rounded-3 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2 shadow-sm mb-3" style="font-size: 0.85rem;">
                <span>Login</span>
                <i data-lucide="arrow-right" style="width: 15px; height: 15px;"></i>
              </button>

              <!-- Link to Sign Up -->
              <div class="text-center pt-3 border-top">
                <span class="small text-secondary" style="font-size: 0.78rem;">Don't have an account?</span>
                <a href="signup.php<?php echo $redirect ? '?redirect=' . urlencode($redirect) . ($roomId ? '&room_id=' . urlencode($roomId) : '') : ''; ?>" class="fw-bold text-decoration-none small ms-1" style="font-size: 0.78rem; color: #002855;">
                  Sign Up
                </a>
              </div>
            </form>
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
    function togglePasswordVisibility(inputId, btnEl) {
      const input = document.getElementById(inputId);
      if (!input) return;
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      if (btnEl) {
        btnEl.innerHTML = `<i data-lucide="${isPass ? 'eye-off' : 'eye'}" style="width: 14px; height: 14px;"></i>`;
        lucide.createIcons();
      }
    }
  </script>
</body>
</html>
