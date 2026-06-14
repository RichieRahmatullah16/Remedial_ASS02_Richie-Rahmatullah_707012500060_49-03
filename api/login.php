<?php
require_once 'db.php';

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data) {
    echo json_encode(['message' => 'Data tidak valid']);
    exit;
}

$email = $conn->real_escape_string($data['email']);
$password = $data['password'];

$result = $conn->query("SELECT * FROM users WHERE email = '$email'");

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    if (password_verify($password, $user['password'])) {
        unset($user['password']); // Don't send password to frontend
        $_SESSION['user'] = $user;
        echo json_encode([
            'message' => 'Login berhasil',
            'user' => $user
        ]);
    } else {
        http_response_code(401);
        echo json_encode(['message' => 'Password salah']);
    }
} else {
    http_response_code(404);
    echo json_encode(['message' => 'Email tidak ditemukan']);
}
?>
