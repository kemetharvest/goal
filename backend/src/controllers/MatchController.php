<?php

require_once __DIR__ . '/../services/MatchService.php';

class MatchController {
    private $matchService;

    public function __construct() {
        $this->matchService = new MatchService();
    }

    public function getMatches() {
        $day = $_GET['day'] ?? 'today';
        $matches = $this->matchService->getMatches($day);
        
        echo json_encode(['matches' => $matches], JSON_UNESCAPED_UNICODE);
    }

    public function getMatchDetails($id) {
        $match = $this->matchService->getMatchDetails($id);
        
        if (!$match) {
            http_response_code(404);
            echo json_encode(['error' => 'Match not found'], JSON_UNESCAPED_UNICODE);
            return;
        }

        echo json_encode(['match' => $match], JSON_UNESCAPED_UNICODE);
    }
}

