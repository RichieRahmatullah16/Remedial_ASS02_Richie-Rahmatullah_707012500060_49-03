<?php
require_once 'db.php';

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data) {
    echo json_encode(['message' => 'Data tidak valid']);
    exit;
}

$nama = $conn->real_escape_string($data['nama']);
$email = $conn->real_escape_string($data['email']);
$password = password_hash($data['password'], PASSWORD_DEFAULT);

// Check if email exists
$check = $conn->query("SELECT id FROM users WHERE email = '$email'");
if ($check->num_rows > 0) {
    http_response_code(400);
    echo json_encode(['message' => 'Email sudah terdaftar']);
    exit;
}

$sql = "INSERT INTO users (nama, email, password) VALUES ('$nama', '$email', '$password')";

if ($conn->query($sql)) {
    echo json_encode(['message' => 'Registrasi berhasil']);
} else {
    http_response_code(500);
    echo json_encode(['message' => 'Gagal menyimpan data: ' . $conn->error]);
}
?>
