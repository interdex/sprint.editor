<?php
$settings = [
    'title' => 'Контент парковки',
    'layout_enabled' => ['layout_1', 'layout_2'],
    'block_toolbar' => [
        [
            'title' => 'Основное',
            'blocks' => [
                'text',
                'image',
            ],
        ],
        [
            'title' => 'Дополнительно',
            'blocks' => [
                'my_quote_mini',
            ],
        ],
    ],
    'block_enabled' => [
        'text',
        'image',
        'my_quote_mini',
    ],
];
