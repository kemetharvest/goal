<?php

// Simple Match model (optional - can be used for validation/transformation)
class Match {
    public $id;
    public $homeTeam;
    public $awayTeam;
    public $leagueName;
    public $stageOrDescription;
    public $matchTime;
    public $status;
    public $score;
    public $channelName;
    public $date;

    public function __construct($data) {
        $this->id = $data['id'] ?? null;
        $this->homeTeam = $data['homeTeam'] ?? null;
        $this->awayTeam = $data['awayTeam'] ?? null;
        $this->leagueName = $data['leagueName'] ?? null;
        $this->stageOrDescription = $data['stageOrDescription'] ?? null;
        $this->matchTime = $data['matchTime'] ?? null;
        $this->status = $data['status'] ?? null;
        $this->score = $data['score'] ?? null;
        $this->channelName = $data['channelName'] ?? null;
        $this->date = $data['date'] ?? null;
    }
}

