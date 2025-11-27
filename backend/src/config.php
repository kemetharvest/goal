<?php

// API Configuration
define('FOOTBALL_API_BASE_URL', getenv('FOOTBALL_API_BASE_URL') ?: '');
define('FOOTBALL_API_KEY', getenv('FOOTBALL_API_KEY') ?: '');

// CORS Configuration
define('ALLOWED_ORIGINS', [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
]);

// Timezone
date_default_timezone_set('Asia/Riyadh');

