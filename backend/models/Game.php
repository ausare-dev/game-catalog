<?php
require_once __DIR__ . '/../config/database.php';

class Game {
    private $conn;
    private $table_name = "games";
    
    public $id;
    public $slug;
    public $name;
    public $description;
    public $released;
    public $poster;
    public $rating;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    public function readAll($orderBy = 'id', $orderDirection = 'ASC') {
        $allowedFields = ['id', 'name', 'rating', 'released'];
        $allowedDirections = ['ASC', 'DESC'];
        
        if (!in_array($orderBy, $allowedFields)) {
            $orderBy = 'id';
        }
        
        if (!in_array(strtoupper($orderDirection), $allowedDirections)) {
            $orderDirection = 'ASC';
        }
        
        $query = "SELECT 
                    id, 
                    slug, 
                    name, 
                    poster, 
                    rating 
                  FROM " . $this->table_name . " 
                  ORDER BY " . $orderBy . " " . $orderDirection;
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        return $stmt;
    }
    
    public function readBySlug($slug) {
        $query = "SELECT 
                    id, 
                    slug, 
                    name, 
                    description, 
                    released, 
                    poster, 
                    rating 
                  FROM " . $this->table_name . " 
                  WHERE slug = :slug 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':slug', $slug);
        $stmt->execute();
        
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($row) {
            $this->id = $row['id'];
            $this->slug = $row['slug'];
            $this->name = $row['name'];
            $this->description = $row['description'];
            $this->released = $row['released'];
            $this->poster = $row['poster'];
            $this->rating = floatval($row['rating']);
            
            return true;
        }
        
        return false;
    }
    
    public function gameExists($slug) {
        $query = "SELECT id FROM " . $this->table_name . " WHERE slug = :slug LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':slug', $slug);
        $stmt->execute();
        
        return $stmt->rowCount() > 0;
    }
    
    public function toArray() {
        return [
            'id' => intval($this->id),
            'slug' => $this->slug,
            'name' => $this->name,
            'description' => $this->description,
            'released' => $this->released,
            'poster' => $this->poster,
            'rating' => floatval($this->rating)
        ];
    }
}
?>