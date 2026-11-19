<?php

/*
| Mock exam blueprints.
|
| Official (CSC Examination Advisory No. 02, s. 2026): the Professional test proper has 150 scored items in
| 3 hours 10 minutes; the Sub-Professional test proper has 145 scored items in 2 hours 40 minutes. Each level
| also has a 20-item Examinee Descriptive Questionnaire (personal data, not scored), left out here.
| Passing is a general rating of at least 80.00.
|
| Parts follow the CSC scope: Verbal, Analytical (Professional only), Clerical (Sub-Professional only),
| Numerical and General Information. The CSC does not publish how many items come from each subtest, so the
| per-section counts below are estimates. Each part maps section slugs (from questions.json) to how many
| questions to draw from that section.
*/

$generalInformation = [
    'key' => 'general-information',
    'title' => 'General Information',
    'sections' => [
        'constitution' => 6,
        'ra-6713' => 5,
        'peace-human-rights' => 5,
        'environment' => 4,
    ],
];

$numerical = [
    'key' => 'numerical',
    'title' => 'Numerical Ability',
    'sections' => [
        'basic-operations' => 13,
        'number-series' => 12,
        'word-problems' => 15,
    ],
];

return [
    'passing_rate' => 80,

    // Sections whose choices refer to labels in the question (a–e under underlined words), so their order
    // must not be shuffled in the mock exam.
    'fixed_order_sections' => ['error-recognition', 'pagkilala-sa-mali'],

    'levels' => [
        'professional' => [
            'title' => 'Professional',
            'minutes' => 190,
            'parts' => [
                [
                    'key' => 'verbal',
                    'title' => 'Verbal Ability',
                    'sections' => [
                        'synonyms' => 6,
                        'antonyms' => 6,
                        'sentence-completion' => 6,
                        'error-recognition' => 6,
                        'paragraph-organization' => 3,
                        'reading-comprehension' => 6,
                        'kasingkahulugan' => 4,
                        'kasalungat' => 4,
                        'wastong-gamit' => 4,
                        'pagkilala-sa-mali' => 3,
                        'pag-unawa-sa-binasa' => 2,
                    ],
                ],
                [
                    'key' => 'analytical',
                    'title' => 'Analytical Ability',
                    'sections' => [
                        'word-analogy' => 14,
                        'assumptions-conclusions' => 10,
                        'data-interpretation' => 8,
                        'abstract-reasoning' => 8,
                    ],
                ],
                $numerical,
                $generalInformation,
            ],
        ],

        'subprofessional' => [
            'title' => 'Sub-Professional',
            'minutes' => 160,
            'parts' => [
                [
                    'key' => 'verbal',
                    'title' => 'Verbal Ability',
                    'sections' => [
                        'synonyms' => 7,
                        'antonyms' => 7,
                        'sentence-completion' => 7,
                        'error-recognition' => 6,
                        'paragraph-organization' => 3,
                        'reading-comprehension' => 6,
                        'kasingkahulugan' => 5,
                        'kasalungat' => 5,
                        'wastong-gamit' => 4,
                        'pagkilala-sa-mali' => 3,
                        'pag-unawa-sa-binasa' => 2,
                    ],
                ],
                [
                    'key' => 'clerical',
                    'title' => 'Clerical Ability',
                    'sections' => [
                        'filing' => 15,
                        'spelling' => 15,
                    ],
                ],
                $numerical,
                $generalInformation,
            ],
        ],
    ],
];
