import { useCallback, useEffect, useState } from 'react';

// Progress is kept per browser. Shape:
// { instant: bool, sections: { [slug]: { picks: {qid: choice}, results: {qid: {...}}, total } } }
// v3: questions are keyed by their stable key ("synonyms-4"), which survives re-seeding.
const KEY = 'cse2026-progress-v3';
const EMPTY = { instant: true, sections: {} };

function load() {
    try {
        const s = JSON.parse(localStorage.getItem(KEY));
        if (s && s.sections) return s;
    } catch (e) { /* storage unavailable */ }
    return EMPTY;
}

export function useProgress() {
    const [state, setState] = useState(load);

    useEffect(() => {
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    }, [state]);

    const update = useCallback((slug, fn) => {
        setState((s) => {
            const cur = s.sections[slug] || { picks: {}, results: {} };
            return { ...s, sections: { ...s.sections, [slug]: fn(cur) } };
        });
    }, []);

    const pick = useCallback((slug, qid, choice) =>
        update(slug, (c) => ({ ...c, picks: { ...c.picks, [qid]: choice } })), [update]);

    const addResults = useCallback((slug, results) =>
        update(slug, (c) => ({ ...c, results: { ...c.results, ...results } })), [update]);

    const resetSection = useCallback((slug) =>
        setState((s) => {
            const sections = { ...s.sections };
            delete sections[slug];
            return { ...s, sections };
        }), []);

    const resetAll = useCallback(() => setState((s) => ({ ...EMPTY, instant: s.instant })), []);
    const setInstant = useCallback((instant) => setState((s) => ({ ...s, instant })), []);

    return { state, pick, addResults, resetSection, resetAll, setInstant };
}

export function sectionStats(state, slug) {
    const sec = state.sections[slug] || { picks: {}, results: {} };
    const results = Object.values(sec.results);
    return {
        answered: Object.keys(sec.picks).length,
        graded: results.length,
        correct: results.filter((r) => r.correct).length,
    };
}
