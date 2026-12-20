<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/bootstrap.php';
require_method('POST');

$body = read_json_body();

$patientName = trim((string)($body['patientName'] ?? ''));
$email = filter_var(trim((string)($body['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$phone = trim((string)($body['phone'] ?? ''));
$serviceId = trim((string)($body['serviceId'] ?? 'general'));
$serviceTitle = trim((string)($body['serviceTitle'] ?? 'Medical Consultation'));
$preferredDate = trim((string)($body['preferredDate'] ?? ''));
$preferredTime = trim((string)($body['preferredTime'] ?? ''));
$consultationType = ($body['consultationType'] ?? 'in-person') === 'telemedicine' ? 'telemedicine' : 'in-person';
$notes = trim((string)($body['notes'] ?? ''));

if ($patientName === '' || !$email || $phone === '' || $preferredDate === '') {
    json_response(['error' => 'Please complete all required fields with a valid email.'], 422);
}

$record = [
    'id' => 'apt-' . bin2hex(random_bytes(6)),
    'patientName' => $patientName,
    'email' => $email,
    'phone' => $phone,
    'serviceId' => $serviceId,
    'serviceTitle' => $serviceTitle,
    'preferredDate' => $preferredDate,
    'preferredTime' => $preferredTime,
    'consultationType' => $consultationType,
    'notes' => $notes,
    'status' => 'pending',
    'createdAt' => gmdate('c'),
];

$appointments = read_storage_json('appointments.json', []);
if (!is_array($appointments)) {
    $appointments = [];
}
array_unshift($appointments, $record);
write_storage_json('appointments.json', $appointments);

// Send email notification to clinic via cPanel mail()
$to = (string)($config['clinic_email'] ?? 'contact@bsyahya.com');
$from = (string)($config['from_email'] ?? 'no-reply@bsyahya.com');
$subject = "New Appointment Request: {$patientName} ({$preferredDate})";
$message = implode("\r\n", [
    "New appointment request submitted on bsyahya.com:",
    "",
    "Patient: {$patientName}",
    "Email: {$email}",
    "Phone: {$phone}",
    "Service: {$serviceTitle}",
    "Format: {$consultationType}",
    "Preferred Date/Time: {$preferredDate} {$preferredTime}",
    "Notes: " . ($notes !== '' ? $notes : 'None'),
]);
$headers = "From: {$from}\r\nReply-To: {$email}\r\nContent-Type: text/plain; charset=UTF-8\r\n";
@mail($to, $subject, $message, $headers);

json_response($record, 201);
