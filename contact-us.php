<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contact Us | PrimeFly Tickets</title>
  <meta
    name="description"
    content="Contact PrimeFly Tickets for flight booking help, travel support, and general inquiries."
  />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="assets/style.css" />
  <style>
    .contact-page {
      position: relative;
      min-height: 100vh;
      background: url('assets/background-placeholder.jpg') center center / cover no-repeat;
      padding-top: 120px;
      padding-bottom: 80px;
    }

    .contact-overlay {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(to bottom, rgba(3,25,70,0.68), rgba(7,22,58,0.76) 30%, rgba(6,22,70,0.82) 62%, rgba(8,18,56,0.90) 100%);
    }

    .contact-wrap {
      position: relative;
      z-index: 2;
    }

    .contact-card {
      width: min(100%, 980px);
      margin: 0 auto;
      background: rgba(255,255,255,0.90);
      border: 1px solid rgba(255,255,255,0.38);
      border-radius: 30px;
      box-shadow: 0 24px 60px rgba(12, 56, 130, 0.16);
      overflow: hidden;
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .contact-head {
      background: linear-gradient(135deg, rgba(10,85,214,.92), rgba(35,107,231,.80));
      padding: 28px 24px 22px;
      text-align: center;
      color: #fff;
    }

    .contact-head h1 {
      margin: 0;
      font-size: clamp(30px, 4vw, 48px);
      font-weight: 900;
      line-height: 1.08;
    }

    .contact-head p {
      margin: 10px 0 0;
      color: rgba(255,255,255,0.90);
      font-size: 15px;
    }

    .contact-body {
      padding: 32px 28px;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 28px;
    }

    .contact-info-card {
      background: rgba(255,255,255,0.72);
      border: 1px solid rgba(21,101,229,0.10);
      border-radius: 22px;
      padding: 22px 18px;
      text-align: center;
      box-shadow: 0 12px 26px rgba(10, 60, 145, 0.06);
    }

    .contact-info-card h3 {
      margin: 0 0 10px;
      color: #0b1b4d;
      font-size: 20px;
      font-weight: 900;
    }

    .contact-info-card p,
    .contact-info-card a {
      margin: 0;
      color: #4c6c9f;
      line-height: 1.7;
      font-size: 15px;
    }

    .contact-action {
      text-align: center;
      padding: 12px 0 0;
    }

    .contact-call-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-width: 260px;
      min-height: 58px;
      padding: 14px 24px;
      border-radius: 18px;
      background: linear-gradient(180deg, #3566dd 0%, #2559d9 100%);
      color: #fff;
      font-size: 20px;
      font-weight: 900;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.22), 0 14px 30px rgba(21, 101, 229, 0.20);
    }

    .contact-note {
      margin-top: 16px;
      text-align: center;
      color: #4c6c9f;
      font-size: 15px;
      line-height: 1.7;
    }

    @media (max-width: 991px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 767px) {
      .contact-page {
        padding-top: 100px;
        padding-bottom: 40px;
      }

      .contact-head {
        padding: 22px 18px 18px;
      }

      .contact-body {
        padding: 22px 18px;
      }

      .contact-call-btn {
        width: 100%;
        min-width: 0;
      }
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="container nav-shell">
      <a href="index.php" class="brand">
        <img src="assets/logo.png" alt="PrimeFly Tickets logo" class="brand-logo" />
      </a>

      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="mainNav">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="main-nav" id="mainNav">
        <a class="nav-link" href="index.php">Home</a>
        <a class="nav-link" href="privacy-policy.php">Privacy Policy</a>
        <a class="nav-link" href="terms-conditions.php">Terms &amp; Conditions</a>
        <a class="nav-link" href="contact-us.php">Contact Us</a>
      </nav>
    </div>
  </header>

  <main class="contact-page">
    <div class="contact-overlay"></div>

    <div class="container contact-wrap">
      <div class="contact-card">
        <div class="contact-head">
          <h1>Contact Us</h1>
          <p>We’re here to help with general inquiries and travel-related support.</p>
        </div>

        <div class="contact-body">
          <div class="contact-grid">
            <div class="contact-info-card">
              <h3>Phone Support</h3>
              <p><a href="tel:+18001234567">+1 (800) 123-4567</a></p>
            </div>

            <div class="contact-info-card">
              <h3>Email</h3>
              <p><a href="mailto:support@primeflytickets.com">support@primeflytickets.com</a></p>
            </div>

            <div class="contact-info-card">
              <h3>Availability</h3>
              <p>24/7 assistance for customer support and travel-related inquiries.</p>
            </div>
          </div>

          <div class="contact-action">
            <a class="contact-call-btn" href="tel:+18001234567">
              <span>📞</span>
              <span>CALL NOW</span>
            </a>
          </div>

          <p class="contact-note">
            For urgent assistance, calling is the fastest way to reach our team. For non-urgent matters, you may also contact us by email.
          </p>
        </div>
      </div>
    </div>
  </main>

  <script src="assets/script.js"></script>
</body>
</html>