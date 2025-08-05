<?php
class BasicAuth {
    private static $validToken = "Z2FtZXNfdG9rZW4=";
    
    public static function authenticate() {
        $headers = self::getAuthorizationHeader();
        
        if (!$headers) {
            self::sendUnauthorizedResponse("Authorization header missing");
            return false;
        }
        
        if (!preg_match('/Basic\s+(.*)$/i', $headers, $matches)) {
            self::sendUnauthorizedResponse("Invalid authorization format");
            return false;
        }
        
        $token = $matches[1];
        
        if ($token !== self::$validToken) {
            self::sendUnauthorizedResponse("Invalid token");
            return false;
        }
        
        return true;
    }
    
    private static function getAuthorizationHeader() {
        $headers = null;
        
        if (isset($_SERVER['Authorization'])) {
            $headers = trim($_SERVER["Authorization"]);
        } else if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
            $headers = trim($_SERVER["HTTP_AUTHORIZATION"]);
        } elseif (function_exists('apache_request_headers')) {
            $requestHeaders = apache_request_headers();
            $requestHeaders = array_combine(array_map('ucwords', array_keys($requestHeaders)), array_values($requestHeaders));
            if (isset($requestHeaders['Authorization'])) {
                $headers = trim($requestHeaders['Authorization']);
            }
        }
        
        return $headers;
    }
    
    private static function sendUnauthorizedResponse($message) {
        http_response_code(401);
        header('Content-Type: application/json');
        echo json_encode([
            "error" => "Unauthorized",
            "message" => $message
        ]);
        exit();
    }
    
    public static function getValidToken() {
        return self::$validToken;
    }
}
?>