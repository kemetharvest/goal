<?php

require_once __DIR__ . '/../models/Match.php';
require_once __DIR__ . '/../data/MockData.php';

class MatchService {
    private $mockData;

    public function __construct() {
        $this->mockData = new MockData();
    }

    public function getMatches($day = 'today') {
        $allMatches = $this->mockData->getMatches();
        
        $today = date('Y-m-d');
        $yesterday = date('Y-m-d', strtotime('-1 day'));
        $tomorrow = date('Y-m-d', strtotime('+1 day'));

        $filtered = array_filter($allMatches, function($match) use ($day, $today, $yesterday, $tomorrow) {
            $matchDate = $match['date'] ?? $today;
            
            switch ($day) {
                case 'yesterday':
                    return $matchDate === $yesterday;
                case 'tomorrow':
                    return $matchDate === $tomorrow;
                case 'today':
                default:
                    return $matchDate === $today;
            }
        });

        return array_values($filtered);
    }

    public function getMatchDetails($id) {
        $matches = $this->mockData->getMatches();
        
        foreach ($matches as $match) {
            if ($match['id'] == $id) {
                return $this->mockData->getMatchDetails($id);
            }
        }

        return null;
    }

    public function updateMatch($id, $data) {
        // Simulate match update
        return array_merge($this->getMatchDetails($id), $data);
    }
}

