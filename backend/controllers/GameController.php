<?php
require_once __DIR__ . '/../models/Game.php';

class GameController {
    private $db;
    private $game;
    
    public function __construct($database) {
        $this->db = $database;
        $this->game = new Game($database);
    }
    
    public function getAllGames() {
        $orderBy = $_GET['sort'] ?? 'id';
        $orderDirection = $_GET['order'] ?? 'ASC';
        
        try {
            $stmt = $this->game->readAll($orderBy, $orderDirection);
            $games = [];
            
            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                $games[] = [
                    'id' => intval($row['id']),
                    'slug' => $row['slug'],
                    'name' => $row['name'],
                    'poster' => $row['poster'],
                    'rating' => floatval($row['rating'])
                ];
            }
            
            $this->sendJsonResponse($games);
            
        } catch (Exception $e) {
            $this->sendErrorResponse(500, "Internal server error", $e->getMessage());
        }
    }
    
    public function getGameBySlug($slug) {
        if (empty($slug)) {
            $this->sendErrorResponse(400, "Bad request", "Slug parameter is required");
            return;
        }
        
        try {
            if ($this->game->readBySlug($slug)) {
                $gameData = $this->game->toArray();
                $this->sendJsonResponse($gameData);
            } else {
                $this->sendErrorResponse(404, "Not found", "Game with slug '{$slug}' not found");
            }
            
        } catch (Exception $e) {
            $this->sendErrorResponse(500, "Internal server error", $e->getMessage());
        }
    }
    
    private function sendJsonResponse($data, $httpCode = 200) {
        http_response_code($httpCode);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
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
?>