<?php

require_once __DIR__ . '/../services/NewsService.php';

class NewsController {
    private $newsService;

    public function __construct() {
        $this->newsService = new NewsService();
    }

    public function getNews() {
        $news = $this->newsService->getNews();
        echo json_encode(['news' => $news], JSON_UNESCAPED_UNICODE);
    }

    public function getNewsDetails($id) {
        $news = $this->newsService->getNewsDetails($id);
        
        if (!$news) {
            http_response_code(404);
            echo json_encode(['error' => 'News not found'], JSON_UNESCAPED_UNICODE);
            return;
        }

        echo json_encode(['news' => $news], JSON_UNESCAPED_UNICODE);
    }
}

