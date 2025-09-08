<?php
header("Content-Type: application/json");

// CORS
$origin = "https://optica2.testbleap.in";
header("Access-Control-Allow-Origin: $origin");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error'=>'Method not allowed']); exit; }

// Read JSON
$input   = json_decode(file_get_contents('php://input'), true) ?: [];
$name    = trim($input['name'] ?? '');
$email   = trim($input['email'] ?? '');
$subject = trim($input['subject'] ?? 'Website enquiry');
$message = trim($input['message'] ?? '');
$website = trim($input['website'] ?? ''); // honeypot

// Basic checks
if ($website !== '') { echo json_encode(['ok'=>true]); exit; }
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
  http_response_code(400); echo json_encode(['error'=>'Invalid payload']); exit;
}

/* -------------------- Save lead to collections as JSON Lines -------------------- */
function save_lead(array $row): void {
  $dir  = dirname(__DIR__) . '/collections';
  if (!is_dir($dir)) { @mkdir($dir, 0755, true); }
  $file = $dir . '/leads-' . date('Y-m') . '.jsonl';
  $row += [
    'ts' => gmdate('c'),
    'ip' => $_SERVER['REMOTE_ADDR']     ?? '',
    'ua' => $_SERVER['HTTP_USER_AGENT'] ?? '',
  ];
  @file_put_contents($file, json_encode($row, JSON_UNESCAPED_UNICODE) . PHP_EOL, FILE_APPEND | LOCK_EX);
}
save_lead(['name'=>$name,'email'=>$email,'subject'=>$subject,'message'=>$message]);

/* -------------------- Send emails (PHPMailer) -------------------- */
require __DIR__ . '/lib/PHPMailer.php';
require __DIR__ . '/lib/SMTP.php';
require __DIR__ . '/lib/Exception.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Common SMTP config
$smtpHost = getenv('SMTP_HOST') ?: 'smtp.gmail.com';
$smtpUser = getenv('SMTP_USER') ?: '6giridharan@gmail.com';
$smtpPass = getenv('SMTP_PASS') ?: 'gers divk epsi sxuk';
$smtpPort = intval(getenv('SMTP_PORT') ?: 587);
$useStartTLS = true; // set false + port 465 for SMTPS if you prefer

$fromEmail = getenv('MAIL_FROM')      ?: $smtpUser; // Gmail: should match authenticated account
$fromName  = getenv('MAIL_FROM_NAME') ?: 'Optica Website';
$toEmail   = getenv('MAIL_TO')        ?: 'deepak@bleapdigital.com';

// HTML helpers
function e($s){ return htmlspecialchars($s ?? '', ENT_QUOTES, 'UTF-8'); }
$leadHtml = '<p><b>Name:</b> '.e($name).'</p>'
          . '<p><b>Email:</b> '.e($email).'</p>'
          . '<p><b>Subject:</b> '.e($subject).'</p>'
          . '<hr/><pre style="white-space:pre-wrap;">'.e($message).'</pre>';
$leadText = "Name: $name\nEmail: $email\nSubject: $subject\n\n$message";

try {
  // 1) Send to your team
  $mail = new PHPMailer(true);
  $mail->CharSet  = 'UTF-8';
  $mail->Encoding = PHPMailer::ENCODING_BASE64;
  $mail->isSMTP();
  $mail->Host = $smtpHost; $mail->SMTPAuth = true;
  $mail->Username = $smtpUser; $mail->Password = $smtpPass;
  if ($useStartTLS) { $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; $mail->Port = 587; }
  else { $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; $mail->Port = 465; }

  $mail->setFrom($fromEmail, $fromName);
  $mail->addAddress($toEmail);
  $mail->addReplyTo($email, $name);

  // Optional archive
  // $mail->addBCC('archive@yourdomain.com');

  $mail->isHTML(true);
  $mail->Subject = '[Website] ' . $subject . ' — ' . $name;
  $mail->Body    = $leadHtml;
  $mail->AltBody = $leadText;
  $mail->send();

  // 2) Bot auto-reply to the sender (don’t fail whole request if this fails)
  try {
    $ack = new PHPMailer(true);
    $ack->CharSet  = 'UTF-8';
    $ack->Encoding = PHPMailer::ENCODING_BASE64;
    $ack->isSMTP();
    $ack->Host = $smtpHost; $ack->SMTPAuth = true;
    $ack->Username = $smtpUser; $ack->Password = $smtpPass;
    if ($useStartTLS) { $ack->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; $ack->Port = 587; }
    else { $ack->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; $ack->Port = 465; }

    $ack->setFrom($fromEmail, $fromName);
    $ack->addAddress($email, $name);

    $ack->isHTML(true);
    $ack->Subject = 'We received your message — Optica';
    $ack->Body = '<p>Hi '.e($name).',</p>'
               . '<p>Thanks for contacting Optica. We’ve received your message and will get back to you soon.</p>'
               . '<hr/>'
               . '<p><b>Your message:</b></p>'
               . '<pre style="white-space:pre-wrap;">'.e($message).'</pre>'
               . '<p style="margin-top:16px;color:#6b7280;font-size:12px;">This is an automated acknowledgement. Please reply to this email if you want to add more details.</p>';
    $ack->AltBody = "Hi $name,\n\nThanks for contacting Optica. We’ve received your message and will get back to you soon.\n\n---\nYour message:\n$message\n\n(This is an automated acknowledgement.)";
    $ack->send();
  } catch (Exception $e2) {
    // error_log('Auto-reply failed: ' . $e2->getMessage());
  }

  echo json_encode(['ok'=>true]);
} catch (Exception $e) {
  // error_log('Mailer error: ' . $e->getMessage());
  http_response_code(500);
  echo json_encode(['error'=>'Email send failed']);
}
