<?php
require_once 'db.php';

if (isset($_SESSION['user'])) {
    echo json_encode($_SESSION['user']);
} else {
    http_response_code(401);
    echo json_encode(['message' => 'Unauthorized']);
}
?>
