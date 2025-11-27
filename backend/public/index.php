<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../src/Router.php';
require_once __DIR__ . '/../src/controllers/MatchController.php';
require_once __DIR__ . '/../src/controllers/NewsController.php';
require_once __DIR__ . '/../src/controllers/StreamController.php';

$router = new Router();

// REST API Routes
$router->get('/api/matches', [MatchController::class, 'getMatches']);
$router->get('/api/matches/(\d+)', [MatchController::class, 'getMatchDetails']);

$router->get('/api/news', [NewsController::class, 'getNews']);
$router->get('/api/news/(\d+)', [NewsController::class, 'getNewsDetails']);

// SSE Routes
$router->get('/api/stream/matches', [StreamController::class, 'streamMatches']);
$router->get('/api/stream/matchEvents', [StreamController::class, 'streamMatchEvents']);

$router->dispatch();

