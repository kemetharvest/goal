<?php

class MockData {
    public function getMatches() {
        $today = date('Y-m-d');
        $yesterday = date('Y-m-d', strtotime('-1 day'));
        $tomorrow = date('Y-m-d', strtotime('+1 day'));

        return [
            [
                'id' => 1,
                'homeTeam' => [
                    'id' => 1,
                    'name' => 'أرسنال تحت 19',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Arsenal-Logo.png'
                ],
                'awayTeam' => [
                    'id' => 2,
                    'name' => 'بايرن ميونخ تحت 19',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Bayern-Munich-Logo.png'
                ],
                'leagueName' => 'دوري أبطال أوروبا للشباب',
                'stageOrDescription' => 'دور المجموعات',
                'matchTime' => '03:30 PM',
                'status' => 'live',
                'score' => ['home' => 2, 'away' => 1],
                'channelName' => 'بي إن سبورت',
                'date' => $today
            ],
            [
                'id' => 2,
                'homeTeam' => [
                    'id' => 3,
                    'name' => 'ريال مدريد',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Real-Madrid-Logo.png'
                ],
                'awayTeam' => [
                    'id' => 4,
                    'name' => 'برشلونة',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Barcelona-Logo.png'
                ],
                'leagueName' => 'الدوري الإسباني',
                'stageOrDescription' => 'الجولة 15',
                'matchTime' => '05:00 PM',
                'status' => 'not_started',
                'score' => ['home' => null, 'away' => null],
                'channelName' => 'أبو ظبي الرياضية',
                'date' => $today
            ],
            [
                'id' => 3,
                'homeTeam' => [
                    'id' => 5,
                    'name' => 'مانشستر يونايتد',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Manchester-United-Logo.png'
                ],
                'awayTeam' => [
                    'id' => 6,
                    'name' => 'ليفربول',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Liverpool-Logo.png'
                ],
                'leagueName' => 'الدوري الإنجليزي',
                'stageOrDescription' => 'الجولة 12',
                'matchTime' => '07:30 PM',
                'status' => 'not_started',
                'score' => ['home' => null, 'away' => null],
                'channelName' => 'بي إن سبورت',
                'date' => $today
            ],
            [
                'id' => 4,
                'homeTeam' => [
                    'id' => 7,
                    'name' => 'باريس سان جيرمان',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Paris-Saint-Germain-PSG-Logo.png'
                ],
                'awayTeam' => [
                    'id' => 8,
                    'name' => 'أولمبيك ليون',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Olympique-Lyon-Logo.png'
                ],
                'leagueName' => 'الدوري الفرنسي',
                'stageOrDescription' => 'الجولة 14',
                'matchTime' => '02:00 PM',
                'status' => 'finished',
                'score' => ['home' => 3, 'away' => 1],
                'channelName' => 'أبو ظبي الرياضية',
                'date' => $yesterday
            ],
            [
                'id' => 5,
                'homeTeam' => [
                    'id' => 9,
                    'name' => 'يوفنتوس',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Juventus-Logo.png'
                ],
                'awayTeam' => [
                    'id' => 10,
                    'name' => 'إنتر ميلان',
                    'logoUrl' => 'https://logos-world.net/wp-content/uploads/2020/06/Inter-Milan-Logo.png'
                ],
                'leagueName' => 'الدوري الإيطالي',
                'stageOrDescription' => 'الجولة 13',
                'matchTime' => '04:00 PM',
                'status' => 'not_started',
                'score' => ['home' => null, 'away' => null],
                'channelName' => 'بي إن سبورت',
                'date' => $tomorrow
            ],
        ];
    }

    public function getMatchDetails($id) {
        $matches = $this->getMatches();
        $match = null;

        foreach ($matches as $m) {
            if ($m['id'] == $id) {
                $match = $m;
                break;
            }
        }

        if (!$match) {
            return null;
        }

        // Add detailed information
        $match['description'] = "تفاصيل وموعد مباراة {$match['homeTeam']['name']} و {$match['awayTeam']['name']} بتاريخ {$match['date']} في {$match['leagueName']}.";
        $match['venue'] = 'الملعب الأولمبي';
        $match['city'] = 'مدريد';
        $match['commentator'] = 'محمد الشناوي';
        $match['streamUrl'] = null;
        $match['streamQuality'] = 'HD';

        // Lineups
        $match['lineups'] = [
            'home' => [
                'formation' => '4-1-2-1-2',
                'players' => [
                    ['id' => 1, 'name' => 'حارس المرمى', 'number' => 1, 'position' => 'GK', 'rating' => 7.5],
                    ['id' => 2, 'name' => 'مدافع 1', 'number' => 2, 'position' => 'DF', 'rating' => 7.0],
                    ['id' => 3, 'name' => 'مدافع 2', 'number' => 3, 'position' => 'DF', 'rating' => 7.2],
                    ['id' => 4, 'name' => 'مدافع 3', 'number' => 4, 'position' => 'DF', 'rating' => 6.8],
                    ['id' => 5, 'name' => 'مدافع 4', 'number' => 5, 'position' => 'DF', 'rating' => 7.1],
                    ['id' => 6, 'name' => 'وسط دفاعي', 'number' => 6, 'position' => 'MF', 'rating' => 7.3],
                    ['id' => 7, 'name' => 'وسط 1', 'number' => 7, 'position' => 'MF', 'rating' => 7.5],
                    ['id' => 8, 'name' => 'وسط 2', 'number' => 8, 'position' => 'MF', 'rating' => 7.4],
                    ['id' => 9, 'name' => 'وسط هجومي', 'number' => 9, 'position' => 'MF', 'rating' => 8.0],
                    ['id' => 10, 'name' => 'مهاجم 1', 'number' => 10, 'position' => 'FW', 'rating' => 8.5],
                    ['id' => 11, 'name' => 'مهاجم 2', 'number' => 11, 'position' => 'FW', 'rating' => 8.2],
                ]
            ],
            'away' => [
                'formation' => '4-3-3',
                'players' => [
                    ['id' => 12, 'name' => 'حارس المرمى', 'number' => 1, 'position' => 'GK', 'rating' => 7.0],
                    ['id' => 13, 'name' => 'مدافع 1', 'number' => 2, 'position' => 'DF', 'rating' => 6.9],
                    ['id' => 14, 'name' => 'مدافع 2', 'number' => 3, 'position' => 'DF', 'rating' => 7.1],
                    ['id' => 15, 'name' => 'مدافع 3', 'number' => 4, 'position' => 'DF', 'rating' => 6.7],
                    ['id' => 16, 'name' => 'مدافع 4', 'number' => 5, 'position' => 'DF', 'rating' => 7.0],
                    ['id' => 17, 'name' => 'وسط 1', 'number' => 6, 'position' => 'MF', 'rating' => 7.2],
                    ['id' => 18, 'name' => 'وسط 2', 'number' => 7, 'position' => 'MF', 'rating' => 7.4],
                    ['id' => 19, 'name' => 'وسط 3', 'number' => 8, 'position' => 'MF', 'rating' => 7.3],
                    ['id' => 20, 'name' => 'مهاجم 1', 'number' => 9, 'position' => 'FW', 'rating' => 8.0],
                    ['id' => 21, 'name' => 'مهاجم 2', 'number' => 10, 'position' => 'FW', 'rating' => 8.3],
                    ['id' => 22, 'name' => 'مهاجم 3', 'number' => 11, 'position' => 'FW', 'rating' => 7.9],
                ]
            ]
        ];

        // Events
        if ($match['status'] === 'live' || $match['status'] === 'finished') {
            $match['events'] = [
                [
                    'id' => 1,
                    'minute' => 15,
                    'type' => 'goal',
                    'team' => 'home',
                    'playerName' => $match['homeTeam']['name'] . ' - لاعب 10',
                    'description' => 'هدف!'
                ],
                [
                    'id' => 2,
                    'minute' => 25,
                    'type' => 'substitution',
                    'team' => 'away',
                    'playerName' => $match['awayTeam']['name'],
                    'description' => 'خروج: لاعب 7 - دخول: لاعب 15'
                ],
                [
                    'id' => 3,
                    'minute' => 45,
                    'type' => 'goal',
                    'team' => 'away',
                    'playerName' => $match['awayTeam']['name'] . ' - لاعب 9',
                    'description' => 'هدف!'
                ],
                [
                    'id' => 4,
                    'minute' => 67,
                    'type' => 'goal',
                    'team' => 'home',
                    'playerName' => $match['homeTeam']['name'] . ' - لاعب 11',
                    'description' => 'هدف!'
                ],
            ];
        } else {
            $match['events'] = [];
        }

        return $match;
    }

    public function getNews() {
        return [
            [
                'id' => 1,
                'title' => 'أرسنال يتأهل لدور الـ16 من دوري أبطال أوروبا',
                'imageUrl' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
                'summary' => 'تأهل نادي أرسنال الإنجليزي إلى دور الـ16 من بطولة دوري أبطال أوروبا بعد فوزه على بايرن ميونخ بهدفين مقابل هدف.',
                'publishedAt' => date('Y-m-d H:i:s', strtotime('-2 hours'))
            ],
            [
                'id' => 2,
                'title' => 'ريال مدريد يستعد لمواجهة برشلونة في الكلاسيكو',
                'imageUrl' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
                'summary' => 'يستعد ريال مدريد لمواجهة برشلونة في مباراة الكلاسيكو المرتقبة يوم السبت المقبل.',
                'publishedAt' => date('Y-m-d H:i:s', strtotime('-5 hours'))
            ],
            [
                'id' => 3,
                'title' => 'مانشستر يونايتد يعلن عن تعاقد جديد',
                'imageUrl' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
                'summary' => 'أعلن نادي مانشستر يونايتد عن تعاقده مع لاعب جديد في خط الوسط.',
                'publishedAt' => date('Y-m-d H:i:s', strtotime('-1 day'))
            ],
            [
                'id' => 4,
                'title' => 'ليفربول يحقق فوزاً كبيراً على تشيلسي',
                'imageUrl' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
                'summary' => 'حقق ليفربول فوزاً كبيراً على تشيلسي بنتيجة 4-0 في مباراة الدوري الإنجليزي.',
                'publishedAt' => date('Y-m-d H:i:s', strtotime('-2 days'))
            ],
            [
                'id' => 5,
                'title' => 'باريس سان جيرمان يتصدر الدوري الفرنسي',
                'imageUrl' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
                'summary' => 'تصدر باريس سان جيرمان جدول الدوري الفرنسي بعد فوزه على أولمبيك ليون.',
                'publishedAt' => date('Y-m-d H:i:s', strtotime('-3 days'))
            ],
            [
                'id' => 6,
                'title' => 'يوفنتوس يستعد لمواجهة إنتر ميلان',
                'imageUrl' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
                'summary' => 'يستعد يوفنتوس لمواجهة إنتر ميلان في مباراة قوية في الدوري الإيطالي.',
                'publishedAt' => date('Y-m-d H:i:s', strtotime('-4 days'))
            ],
        ];
    }

    public function getNewsDetails($id) {
        $news = $this->getNews();
        
        foreach ($news as $item) {
            if ($item['id'] == $id) {
                $item['content'] = '<p>هذا محتوى تفصيلي للخبر. يمكن إضافة المزيد من التفاصيل هنا.</p><p>يمكن أن يحتوي الخبر على عدة فقرات ومعلومات إضافية عن الحدث الرياضي.</p>';
                return $item;
            }
        }

        return null;
    }
}

