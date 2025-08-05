<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config/database.php';
require_once 'auth/BasicAuth.php';
require_once 'controllers/GameController.php';

class ApiRouter {
    private $db;
    private $gameController;
    
    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
        
        if (!$this->db) {
            http_response_code(500);
            echo json_encode(["error" => "Database connection failed"]);
            exit();
        }
        
        $this->gameController = new GameController($this->db);
    }
    
    public function handleRequest() {
        if (!BasicAuth::authenticate()) {
            return;
        }
        
        $requestUri = $_SERVER['REQUEST_URI'];
        $requestMethod = $_SERVER['REQUEST_METHOD'];
        
        $uri = parse_url($requestUri, PHP_URL_PATH);
        
        $basePath = '/backend';
        if (strpos($uri, $basePath) === 0) {
            $uri = substr($uri, strlen($basePath));
        }
        
        switch ($requestMethod) {
            case 'GET':
                $this->handleGetRequest($uri);
                break;
            default:
                $this->sendErrorResponse(405, "Method not allowed", "Method {$requestMethod} is not allowed");
                break;
        }
    }
    
    private function handleGetRequest($uri) {
        $uri = trim($uri, '/');
        
        if ($uri === 'games') {
            $this->gameController->getAllGames();
            
        } elseif (preg_match('/^game\/(.+)$/', $uri, $matches)) {
            $slug = $matches[1];
            $this->gameController->getGameBySlug($slug);
            
        } elseif (preg_match('/^images\/(.+)$/', $uri, $matches)) {
            $this->serveImage($matches[1]);
            
        } else {
            $this->sendErrorResponse(404, "Not found", "Endpoint not found");
        }
    }
    
    private function serveImage($filename) {
        $imagePath = __DIR__ . '/images/' . $filename;
        
        if (!file_exists($imagePath)) {
            $this->sendErrorResponse(404, "Not found", "Image not found");
            return;
        }
        
        $extension = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        $mimeTypes = [
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp'
        ];
        
        $mimeType = $mimeTypes[$extension] ?? 'application/octet-stream';
        
        header('Content-Type: ' . $mimeType);
        header('Cache-Control: public, max-age=31536000');
        readfile($imagePath);
    }
    
    private function sendErrorResponse($httpCode, $error, $message) {
        http_response_code($httpCode);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode([
            'error' => $error,
            'message' => $message
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}

try {
    $router = new ApiRouter();
    $router->handleRequest();
} catch (Exception $e) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode([
        'error' => 'Internal server error',
        'message' => $e->getMessage()
    ]);
}
?>