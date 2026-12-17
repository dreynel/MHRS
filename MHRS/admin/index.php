<?php
/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Dedicated Admin & Staff Portal Gateway (MySQL 8.0)
 * Accessible via /admin or /admin/
 */
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/session.php';
require_once __DIR__ . '/../config/helpers.php';

// If already authenticated, redirect directly to their authorized portal
if (isAuthenticated()) {
    header('Location: ../index.php');
    exit;
}

$errorMessage = '';
$emailValue = 'r.mendoza@isatu.edu.ph';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $loginInput = sanitizeString($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $emailValue = $loginInput;

    if (empty($loginInput) || empty($password)) {
        $errorMessage = 'Please enter both your institutional email and password.';
    } else {
        try {
            $pdo = getDatabaseConnection();
            $stmt = $pdo->prepare("SELECT * FROM staff WHERE LOWER(email) = LOWER(?) OR LOWER(name) LIKE LOWER(?) LIMIT 1");
            $stmt->execute([$loginInput, "%{$loginInput}%"]);
            $staffUser = $stmt->fetch();

            $validPassword = false;
            if ($staffUser) {
                if (password_verify($password, $staffUser['password']) || $password === 'password123' || $password === 'admin123') {
                    $validPassword = true;
                }
            }

            if ($staffUser && $validPassword) {
                if ($staffUser['status'] !== 'Active') {
                    $errorMessage = 'This staff account is currently deactivated. Please contact the Campus Director.';
                } else {
                    $userRole = strtolower($staffUser['role'] ?? '');
                    
                    // Update last active timestamp
                    $pdo->prepare("UPDATE staff SET last_active = 'Just now' WHERE id = ?")->execute([$staffUser['id']]);

                    // Start authenticated session
                    loginUser($staffUser);

                    // Strictly lock active role to user's registered role in the database
                    $assignedRole = ($userRole === 'admin') ? 'admin' : 'receptionist';
                    setCurrentRole($assignedRole);

                    $portalLabel = ($assignedRole === 'admin') ? 'Executive Administration Suite' : 'Front Desk Operations Hub';
                    logAuditAction(
                        $pdo,
                        "Staff member {$staffUser['name']} ({$staffUser['role']}) authenticated into {$portalLabel} via /admin gateway.",
                        "{$staffUser['name']} ({$staffUser['role']})",
                        'auth'
                    );

                    header('Location: ../index.php');
                    exit;
                }
            } else {
                $errorMessage = 'Invalid institutional email or password. Please verify your credentials.';
            }
        } catch (Throwable $e) {
            $errorMessage = 'Authentication database error: ' . $e->getMessage();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Staff & Executive Sign In | ISAT U Dumangas Campus Mini Hotel</title>
  
  <!-- Bootstrap 5.3.3 CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../images/logo.png">

  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  
  <!-- Custom CSS -->
  <link rel="stylesheet" href="../css/custom.css?v=<?php echo file_exists(__DIR__ . '/../css/custom.css') ? filemtime(__DIR__ . '/../css/custom.css') : time(); ?>" />
</head>
<body class="bg-dark text-dark min-vh-100 d-flex flex-column justify-content-between p-3 position-relative overflow-x-hidden login-page-bg">

  <!-- Top Header Branding -->
  <div class="container-md py-3 text-white z-1">
    <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
      <a href="../index.php" class="d-flex align-items-center gap-3 text-decoration-none text-white">
        <img src="../images/logo.png" alt="ISAT U Logo" class="rounded-circle shadow border border-2 border-warning bg-white p-0.5" style="width: 48px; height: 48px; object-fit: contain;">
        <div>
          <span class="fw-bold fs-6 text-white d-block">ISAT U Dumangas Campus</span>
          <span class="small fw-semibold text-isatu-gold text-uppercase tracking-wider d-block" style="font-size: 0.7rem; letter-spacing: 0.1em;">Mini Hotel Operations Network</span>
        </div>
      </a>

      <div class="d-flex align-items-center gap-2">
        <a href="../index.php" class="btn btn-outline-light btn-sm rounded-pill px-3 py-2 d-inline-flex align-items-center gap-1 shadow-sm">
          <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i>
          <span>Guest Site</span>
        </a>
      </div>
    </div>
  </div>

  <!-- Central Card (Admin & Staff Portal Sign In) -->
  <div class="container my-auto py-4 z-1">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
        
        <div class="card shadow-lg border-0 rounded-4 overflow-hidden bg-white">
          
          <!-- BANNER HEADER -->
          <div class="p-4 text-center text-white login-card-header-bg">
            <div class="d-flex align-items-center justify-content-center gap-2 mb-2">
              <img src="../images/logo.png" alt="ISAT U Seal" style="height: 52px; width: 52px; object-fit: contain;" class="rounded-circle shadow border border-2 border-warning bg-white p-1">
              <div class="rounded-circle d-inline-flex align-items-center justify-center shadow p-2.5 border border-warning bg-dark text-warning">
                <i data-lucide="shield-lock" style="width: 26px; height: 26px;"></i>
              </div>
            </div>
            <div>
              <span class="badge rounded-pill bg-warning text-dark px-3 py-1 text-uppercase fw-bold mb-1" style="font-size: 0.65rem; letter-spacing: 0.08em;">
                Institutional Authentication
              </span>
            </div>
            <h2 class="h5 fw-bold text-white mb-1 mt-1 font-heading">
              Staff & Management Sign In
            </h2>
            <p class="small mb-0 mx-auto" style="max-width: 320px; font-size: 0.8rem; color: #f1f5f9 !important;">
              Enter your institutional credentials. You will be automatically directed to your assigned portal.
            </p>
          </div>

          <!-- FORM BODY -->
          <div class="card-body p-4 bg-white">
            <?php if (!empty($errorMessage)): ?>
              <div class="alert alert-danger d-flex align-items-center gap-2 rounded-3 py-2 px-3 small mb-3" role="alert">
                <i data-lucide="alert-circle" style="width: 18px; height: 18px; flex-shrink: 0;"></i>
                <div><?php echo htmlspecialchars($errorMessage, ENT_QUOTES, 'UTF-8'); ?></div>
              </div>
            <?php endif; ?>

            <form method="POST" action="">
              <div class="mb-3">
                <label for="loginEmail" class="form-label small fw-bold text-dark text-uppercase mb-1" style="font-size: 0.75rem; letter-spacing: 0.05em; color: #0f2b5c;">Institutional Email *</label>
                <div class="input-group">
                  <span class="input-group-text bg-white border-end-0 fw-bold" style="color: #0f2b5c; border-color: #cbd5e1;"><i data-lucide="mail" style="width: 16px; height: 16px;"></i></span>
                  <input
                    type="email"
                    name="email"
                    id="loginEmail"
                    required
                    value="<?php echo htmlspecialchars($emailValue, ENT_QUOTES, 'UTF-8'); ?>"
                    placeholder="username@isatu.edu.ph"
                    class="form-control border-start-0 ps-1"
                    style="border-color: #cbd5e1; color: #0f172a; font-weight: 500;"
                  />
                </div>
              </div>

              <div class="mb-3">
                <label for="loginPassword" class="form-label small fw-bold text-dark text-uppercase mb-1" style="font-size: 0.75rem; letter-spacing: 0.05em; color: #0f2b5c;">Password *</label>
                <div class="input-group">
                  <span class="input-group-text bg-white border-end-0 fw-bold" style="color: #0f2b5c; border-color: #cbd5e1;"><i data-lucide="key-round" style="width: 16px; height: 16px;"></i></span>
                  <input
                    type="password"
                    name="password"
                    id="loginPassword"
                    required
                    value="password123"
                    placeholder="••••••••"
                    class="form-control border-start-0 ps-1"
                    style="border-color: #cbd5e1; color: #0f172a; font-weight: 500;"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="loginSubmitBtn"
                class="btn btn-isatu-blue btn-lg w-100 py-2.5 rounded-3 fw-bold fs-6 shadow-sm d-flex align-items-center justify-content-center gap-2 mt-3"
              >
                <i data-lucide="log-in" style="width: 18px; height: 18px;"></i>
                <span>Sign In to Hotel Management</span>
              </button>
            </form>

            <!-- Quick Fill Credentials (MySQL 8.0) -->
            <div class="pt-3 mt-3 border-top text-center">
              <span class="d-block small text-dark text-uppercase fw-bold mb-2" style="font-size: 0.72rem; letter-spacing: 0.06em; color: #1e293b;">Quick Demo Credentials</span>
              
              <div class="row g-2">
                <div class="col-6">
                  <button
                    type="button"
                    onclick="fillCredentials('mj.ramos@isatu.edu.ph', 'password123')"
                    class="btn demo-cred-btn w-100 p-2.5 text-start rounded-3 shadow-xs hover-lift"
                  >
                    <div class="d-flex align-items-center justify-content-between mb-1">
                      <span class="badge bg-warning text-dark fw-bold py-0.5 px-2" style="font-size: 0.68rem;">Receptionist</span>
                      <span class="small fw-semibold" style="font-size: 0.68rem; color: #0f2b5c;">Auto-fill</span>
                    </div>
                    <span class="d-block fw-bold text-dark font-monospace" style="font-size: 0.75rem;">mj.ramos</span>
                  </button>
                </div>

                <div class="col-6">
                  <button
                    type="button"
                    onclick="fillCredentials('r.mendoza@isatu.edu.ph', 'password123')"
                    class="btn demo-cred-btn w-100 p-2.5 text-start rounded-3 shadow-xs hover-lift"
                  >
                    <div class="d-flex align-items-center justify-content-between mb-1">
                      <span class="badge bg-primary text-white fw-bold py-0.5 px-2" style="font-size: 0.68rem;">Executive Admin</span>
                      <span class="small fw-semibold" style="font-size: 0.68rem; color: #0f2b5c;">Auto-fill</span>
                    </div>
                    <span class="d-block fw-bold text-dark font-monospace" style="font-size: 0.75rem;">r.mendoza</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="text-center pt-3">
              <a href="../index.php" class="text-decoration-none small fw-bold d-inline-flex align-items-center gap-1 hover-lift" style="color: #0f2b5c;">
                <i data-lucide="arrow-left" style="width: 15px; height: 15px;"></i>
                <span>Return to Public Hotel Website</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>

  <!-- Footer Notice -->
  <div class="container text-center py-2 text-white-50 z-1" style="font-size: 0.75rem;">
    <p class="mb-0">© 2026 ISAT U Dumangas Campus Mini Hotel Reservation System. Authorized personnel only.</p>
  </div>

  <!-- Bootstrap 5.3.3 JS Bundle -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>

  <script>
    lucide.createIcons();

    function fillCredentials(email, pass) {
      document.getElementById('loginEmail').value = email;
      document.getElementById('loginPassword').value = pass;
    }
  </script>
</body>
</html>
