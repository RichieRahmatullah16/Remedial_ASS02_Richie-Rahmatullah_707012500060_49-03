<?php
require_once 'db.php';

session_destroy();
echo json_encode(['message' => 'Logout berhasil']);
?>
