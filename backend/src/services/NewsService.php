<?php

require_once __DIR__ . '/../data/MockData.php';

class NewsService {
    private $mockData;

    public function __construct() {
        $this->mockData = new MockData();
    }

    public function getNews() {
        return $this->mockData->getNews();
    }

    public function getNewsDetails($id) {
        return $this->mockData->getNewsDetails($id);
    }
}

