<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (empty($email) || empty($password)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Email and password are required"]);
    exit();
}

try {
    // Check hardcoded credentials requested by the user FIRST, before needing a DB
    if ($email === 'VEW' && $password === 'Vew@445') {
        $user = ['id' => 1, 'name' => 'VEW Admin', 'email' => 'VEW'];
    } else {
        // Only connect to DB if it's not the hardcoded admin
        require_once 'db.php';
        $stmt = $pdo->prepare("SELECT id, name, email, password FROM admins WHERE email = ?");
        $stmt->execute([$email]);
        $dbUser = $stmt->fetch();
        if ($dbUser && password_verify($password, $dbUser['password'])) {
            $user = $dbUser;
        } else {
            $user = null;
        }
    }

    if ($user) {
        // Generate a mock JWT for demonstration (Header.Payload.Signature)
        $header = base64_encode(json_encode(["alg" => "HS256", "typ" => "JWT"]));
        $payload = base64_encode(json_encode([
            "id" => $user['id'], 
            "name" => $user['name'],
            "exp" => time() + 3600 // 1 hour expiration
        ]));
        // In real app, sign this with hash_hmac('sha256', "$header.$payload", 'YOUR_SECRET_KEY', true)
        $signature = base64_encode(hash_hmac('sha256', "$header.$payload", 'vew_secret_key', true));
        
        $token = "$header.$payload.$signature";
        
        echo json_encode([
            "status" => "success",
            "token" => $token,
            "user" => [
                "id" => $user['id'],
                "name" => $user['name'],
                "email" => $user['email']
            ]
        ]);
    } else {
        http_response_code(401);
        echo json_encode(["status" => "error", "message" => "Invalid credentials"]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
