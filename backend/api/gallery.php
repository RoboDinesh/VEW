<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    try {
        $stmt = $pdo->query("SELECT * FROM gallery ORDER BY created_at DESC");
        $items = $stmt->fetchAll();
        echo json_encode(["status" => "success", "data" => $items]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} else if ($method === 'POST') {
    // Check if file was uploaded
    if (!isset($_FILES['photo']) || $_FILES['photo']['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Valid photo file is required"]);
        exit();
    }

    $title = $_POST['title'] ?? 'Untitled';
    $category = $_POST['category'] ?? 'General';
    $type = $_POST['type'] ?? 'PHOTO';

    $uploadDir = '../uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $fileName = time() . '_' . basename($_FILES['photo']['name']);
    $fileName = preg_replace("/[^a-zA-Z0-9.\-_]/", "", $fileName); // Sanitize filename
    $targetFilePath = $uploadDir . $fileName;
    
    // The public URL to access the file (assuming backend runs on 8080)
    // Note: In production, this URL should be dynamic or relative.
    $publicUrl = 'http://localhost:8080/uploads/' . $fileName;

    if (move_uploaded_file($_FILES["photo"]["tmp_name"], $targetFilePath)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO gallery (title, type, url, category) VALUES (?, ?, ?, ?)");
            $stmt->execute([$title, $type, $publicUrl, $category]);
            echo json_encode(["status" => "success", "message" => "Photo uploaded successfully", "id" => $pdo->lastInsertId()]);
        } catch (PDOException $e) {
            // Remove file if DB insert fails
            unlink($targetFilePath);
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
        }
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Failed to move uploaded file"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
}
?>
