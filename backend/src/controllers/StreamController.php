<?php

require_once __DIR__ . '/../services/MatchService.php';

class StreamController {
    private $matchService;

    public function __construct() {
        $this->matchService = new MatchService();
    }

    public function streamMatches() {
        // Set headers for SSE
        header('Content-Type: text/event-stream');
        header('Cache-Control: no-cache');
        header('Connection: keep-alive');
        header('X-Accel-Buffering: no'); // Disable buffering for Nginx

        // Prevent timeout
        set_time_limit(0);
        ignore_user_abort(false);

        while (true) {
            // Simulate match updates
            $matches = $this->matchService->getMatches('today');
            
            // Randomly update a live match
            $liveMatches = array_filter($matches, function($match) {
                return $match['status'] === 'live';
            });

            if (!empty($liveMatches)) {
                $randomMatch = $liveMatches[array_rand($liveMatches)];
                
                // Simulate score update
                if (rand(1, 10) === 1) {
                    $randomMatch['score']['home'] = ($randomMatch['score']['home'] ?? 0) + (rand(0, 1));
                    $randomMatch['score']['away'] = ($randomMatch['score']['away'] ?? 0) + (rand(0, 1));
                    
                    echo "data: " . json_encode([
                        'type' => 'match_update',
                        'match' => $randomMatch
                    ], JSON_UNESCAPED_UNICODE) . "\n\n";
                    ob_flush();
                    flush();
                }
            }

            // Check if client disconnected
            if (connection_aborted()) {
                break;
            }

            sleep(5); // Update every 5 seconds
        }
    }

    public function streamMatchEvents() {
        $matchId = $_GET['id'] ?? null;
        
        if (!$matchId) {
            http_response_code(400);
            echo json_encode(['error' => 'Match ID required']);
            return;
        }

        // Set headers for SSE
        header('Content-Type: text/event-stream');
        header('Cache-Control: no-cache');
        header('Connection: keep-alive');
        header('X-Accel-Buffering: no');

        set_time_limit(0);
        ignore_user_abort(false);

        $match = $this->matchService->getMatchDetails($matchId);
        
        if (!$match || $match['status'] !== 'live') {
            echo "data: " . json_encode(['type' => 'error', 'message' => 'Match not live'], JSON_UNESCAPED_UNICODE) . "\n\n";
            ob_flush();
            flush();
            return;
        }

        $eventCounter = count($match['events'] ?? []);
        $minute = 0;

        while (true) {
            // Simulate new event
            if (rand(1, 15) === 1 && $minute < 90) {
                $minute += rand(1, 5);
                $eventCounter++;

                $eventTypes = ['goal', 'substitution', 'yellow_card'];
                $eventType = $eventTypes[array_rand($eventTypes)];
                $team = rand(0, 1) === 0 ? 'home' : 'away';

                $event = [
                    'id' => $eventCounter,
                    'minute' => $minute,
                    'type' => $eventType,
                    'team' => $team,
                    'playerName' => $team === 'home' 
                        ? $match['homeTeam']['name'] . ' - لاعب ' . rand(1, 11)
                        : $match['awayTeam']['name'] . ' - لاعب ' . rand(1, 11),
                    'description' => $eventType === 'goal' 
                        ? 'هدف!' 
                        : ($eventType === 'substitution' ? 'تبديل لاعب' : 'بطاقة صفراء')
                ];

                echo "data: " . json_encode([
                    'type' => 'event',
                    'event' => $event
                ], JSON_UNESCAPED_UNICODE) . "\n\n";
                ob_flush();
                flush();
            }

            if (connection_aborted()) {
                break;
            }

            sleep(3); // Check every 3 seconds
        }
    }
}

