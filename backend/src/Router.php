<?php

class Router {
    private $routes = [];

    public function get($pattern, $handler) {
        $this->routes['GET'][$pattern] = $handler;
    }

    public function post($pattern, $handler) {
        $this->routes['POST'][$pattern] = $handler;
    }

    public function dispatch() {
        $method = $_SERVER['REQUEST_METHOD'];
        $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

        if (!isset($this->routes[$method])) {
            http_response_code(404);
            echo json_encode(['error' => 'Method not allowed']);
            return;
        }

        foreach ($this->routes[$method] as $pattern => $handler) {
            // Convert pattern to regex: escape slashes and convert (\d+) to regex
            $regex = '#^' . str_replace(['/', '(\d+)'], ['\/', '(\d+)'], $pattern) . '$#';
            
            if (preg_match($regex, $uri, $matches)) {
                array_shift($matches); // Remove full match
                
                if (is_array($handler) && count($handler) === 2) {
                    $controller = $handler[0];
                    $methodName = $handler[1];
                    
                    if (class_exists($controller) && method_exists($controller, $methodName)) {
                        $instance = new $controller();
                        call_user_func_array([$instance, $methodName], $matches);
                        return;
                    }
                }
            }
        }

        http_response_code(404);
        echo json_encode(['error' => 'Route not found']);
    }
}
