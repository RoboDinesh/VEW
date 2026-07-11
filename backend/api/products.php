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
    $action = $_GET['action'] ?? 'products';
    
    if ($action === 'categories') {
        try {
            $stmt = $pdo->query("SELECT * FROM product_categories ORDER BY name ASC");
            $categories = $stmt->fetchAll();
            echo json_encode(["status" => "success", "data" => $categories]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => $e->getMessage()]);
        }
    } else {
        // Fetch products
        try {
            $stmt = $pdo->query("
                SELECT p.*, c.name as category_name 
                FROM products p 
                LEFT JOIN product_categories c ON p.category_id = c.id 
                ORDER BY p.created_at DESC
            ");
            $products = $stmt->fetchAll();
            
            foreach ($products as &$product) {
                $product['images'] = $product['images'] ? json_decode($product['images']) : [];
            }
            
            echo json_encode(["status" => "success", "data" => $products]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => $e->getMessage()]);
        }
    }
} else if ($method === 'POST') {
    $action = $_GET['action'] ?? 'products';

    if ($action === 'category') {
        $data = json_decode(file_get_contents("php://input"), true);
        if (!empty($data['name'])) {
            try {
                $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $data['name'])));
                $stmt = $pdo->prepare("INSERT INTO product_categories (name, slug) VALUES (?, ?)");
                $stmt->execute([$data['name'], $slug]);
                echo json_encode(["status" => "success", "message" => "Category created", "id" => $pdo->lastInsertId()]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(["status" => "error", "message" => $e->getMessage()]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "Category name is required"]);
        }
    } else {
        // Create new product
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (isset($data['name']) && isset($data['category_id'])) {
        try {
            $stmt = $pdo->prepare("INSERT INTO products (name, description, features, category_id, images) VALUES (?, ?, ?, ?, ?)");
            $images = isset($data['images']) ? json_encode($data['images']) : json_encode([]);
            
            $stmt->execute([
                $data['name'], 
                $data['description'] ?? null, 
                $data['features'] ?? null, 
                $data['category_id'],
                $images
            ]);
            
            echo json_encode(["status" => "success", "message" => "Product created", "id" => $pdo->lastInsertId()]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => $e->getMessage()]);
        }
    } else {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Name and Category ID are required"]);
    }
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
}
?>
