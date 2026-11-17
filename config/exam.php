<?php

/*
| Mock exam blueprints.
|
| Official (CSC Examination Advisory No. 02, s. 2026): the Professional test proper has 150 scored items in
| 3 hours 10 minutes; the Sub-Professional test proper has 145 scored items in 2 hours 40 minutes. Each level
| also has a 20-item Examinee Descriptive Questionnaire (personal data, not scored), left out here.
| Passing is a general rating of at least 80.00.
|
| The CSC does not publish how many items come from each subtest, so the per-section counts below are
| estimates. Each part lists section slugs (from questions.json) and how many questions to draw from each.
*/

$generalInformation = [
    'key' => 'general-information',
    'title' => 'General Information',
    'sections' => [
        'constitution' => 6,
        'constitution-2' => 4,
        'ra-6713' => 4,
        'peace-human-rights' => 3,
        'environment' => 3,
    ],
];

return [
    'passing_rate' => 80,

    'levels' => [
        'professional' => [
            'title' => 'Professional',
            'minutes' => 190,
            'parts' => [
                [
                    'key' => 'verbal',
                    'title' => 'Verbal Ability',
                    'sections' => [
                        'synonyms' => 5,
                        'antonyms' => 4,
                        'correct-usage' => 6,
                        'identifying-errors' => 6,
                        'paragraph-development' => 2,
                        'reading-comprehension' => 6,
                        'kasingkahulugan' => 3,
                        'kasalungat' => 3,
                        'kawikaan' => 2,
                        'wastong-gamit' => 4,
                        'pagkilala-sa-mali' => 3,
                        'pag-unawa-sa-binasa' => 4,
                        'pagtatalata' => 2,
                    ],
                ],
                [
                    'key' => 'analytical',
                    'title' => 'Analytical Ability',
                    'sections' => [
                        'single-word-analogy' => 8,
                        'double-word-analogy' => 7,
                        'abstract-reasoning' => 8,
                        'assumptions-conclusions' => 8,
                        'data-interpretation' => 5,
                        'data-sufficiency' => 4,
                    ],
                ],
                [
                    'key' => 'numerical',
                    'title' => 'Numerical Ability',
                    'sections' => [
                        'math' => 22,
                        'word-problems-2' => 8,
                        'number-series' => 5,
                        'inductive-reasoning' => 5,
                    ],
                ],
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
                        'synonyms' => 5,
                        'antonyms' => 5,
                        'correct-usage' => 6,
                        'identifying-errors' => 6,
                        'paragraph-development' => 2,
                        'reading-comprehension' => 6,
                        'kasingkahulugan' => 4,
                        'kasalungat' => 4,
                        'kawikaan' => 3,
                        'wastong-gamit' => 5,
                        'pagkilala-sa-mali' => 4,
                        'pag-unawa-sa-binasa' => 3,
                        'pagtatalata' => 2,
                    ],
                ],
                [
                    'key' => 'clerical',
                    'title' => 'Clerical Ability',
                    'sections' => [
                        'alphabetizing' => 15,
                        'spelling' => 15,
                    ],
                ],
                [
                    'key' => 'numerical',
                    'title' => 'Numerical Ability',
                    'sections' => [
                        'math' => 25,
                        'word-problems-2' => 8,
                        'number-series' => 7,
                    ],
                ],
                $generalInformation,
            ],
        ],
    ],
];
