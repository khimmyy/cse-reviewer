import { describe, expect, it } from 'vitest';
import {
    addToHistory, clock, dueAnnouncement, duration, historyEntry, loadHistory, makeChoiceOrder, partTrends,
    shownQuestion, shownResult, toOriginal, toShown, weakSections,
} from './logic';

const memoryStorage = () => {
    const data = {};
    return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); }, removeItem: (k) => { delete data[k]; } };
};

const exam = {
    parts: [{
        key: 'verbal', sections: [
            { slug: 'synonyms', fixed_order: false, questions: [{ id: 'synonyms-1', options: ['a0', 'a1', 'a2', 'a3'] }] },
            { slug: 'error-recognition', fixed_order: true, questions: [{ id: 'error-recognition-1', options: ['p', 'q', 'r', 's', 'No error'] }] },
        ],
    }],
};

describe('clock and duration', () => {
    it('formats time left and rounds up partial seconds', () => {
        expect(clock(190 * 60000)).toBe('3:10:00');
        expect(clock(61500)).toBe('0:01:02');
        expect(clock(1)).toBe('0:00:01');
        expect(clock(0)).toBe('0:00:00');
        expect(clock(-5000)).toBe('0:00:00');
    });
    it('formats durations', () => {
        expect(duration(160 * 60000)).toBe('2 h 40 min');
        expect(duration(45 * 60000)).toBe('45 min');
    });
});

describe('shuffled choices', () => {
    const fixedRand = () => 0; // always swap with index 0: a deterministic, non-identity shuffle
    const order = makeChoiceOrder(exam, fixedRand);

    it('shuffles normal questions but never fixed-order ones', () => {
        expect(order['synonyms-1']).not.toEqual([0, 1, 2, 3]);
        expect([...order['synonyms-1']].sort()).toEqual([0, 1, 2, 3]);
        expect(order['error-recognition-1']).toEqual([0, 1, 2, 3, 4]);
    });

    it('maps between shown and original positions both ways', () => {
        const q = exam.parts[0].sections[0].questions[0];
        const shown = shownQuestion(q, order);
        for (let s = 0; s < 4; s++) {
            const original = toOriginal(order, q, s);
            expect(shown.options[s]).toBe(q.options[original]);
            expect(toShown(order, q, original)).toBe(s);
        }
        expect(toShown(order, q, undefined)).toBeUndefined();
    });

    it('rewrites a grading result into shown positions', () => {
        const q = exam.parts[0].sections[0].questions[0];
        const r = shownResult({ choice: 2, correct: false, answer: 1, alt_answer: null }, order, q);
        expect(shownQuestion(q, order).options[r.answer]).toBe('a1');
        expect(shownQuestion(q, order).options[r.choice]).toBe('a2');
        expect(r.alt_answer).toBeNull();
    });

    it('leaves questions alone when shuffling is off', () => {
        const q = exam.parts[0].sections[0].questions[0];
        expect(shownQuestion(q, null).options).toEqual(q.options);
        expect(toOriginal(null, q, 3)).toBe(3);
    });
});

describe('time announcements', () => {
    it('announces each threshold once, only just after it passes', () => {
        const done = new Set();
        expect(dueAnnouncement(31 * 60000, done)).toBeNull();
        const a = dueAnnouncement(30 * 60000 - 1000, done);
        expect(a.text).toBe('30 minutes left.');
        done.add(a.minutes);
        expect(dueAnnouncement(30 * 60000 - 2000, done)).toBeNull();
        expect(dueAnnouncement(20 * 60000, done)).toBeNull(); // long after 30 min: no replay
        expect(dueAnnouncement(60000, done).text).toBe('1 minute left.');
    });
});

describe('weak areas', () => {
    it('lists sections below the passing mark, lowest first', () => {
        const w = weakSections([
            { slug: 'a', title: 'A', correct: 9, total: 10 },
            { slug: 'b', title: 'B', correct: 2, total: 10 },
            { slug: 'c', title: 'C', correct: 5, total: 10 },
            { slug: 'd', title: 'D', correct: 0, total: 0 },
        ], 80);
        expect(w.map((s) => s.slug)).toEqual(['b', 'c']);
        expect(w[0].percent).toBe(20);
    });
});

describe('history', () => {
    const run = (startedAt, percent, verbal) => ({
        level: 'professional', startedAt, endedAt: startedAt + 3600000, endedBy: 'you', exam: { title: 'Professional' },
        result: { percent, passed: percent >= 80, correct: 0, total: 150, parts: [{ key: 'verbal', title: 'Verbal Ability', correct: verbal, total: 50 }] },
    });

    it('stores newest first and builds per-part trends oldest to newest', () => {
        const storage = memoryStorage();
        addToHistory(historyEntry(run(1000, 60, 30)), storage);
        addToHistory(historyEntry(run(2000, 70, 40)), storage);
        const h = loadHistory(storage);
        expect(h.map((x) => x.percent)).toEqual([70, 60]);
        expect(partTrends(h, 'professional')).toEqual([{ key: 'verbal', title: 'Verbal Ability', scores: [60, 80] }]);
    });

    it('survives broken storage contents', () => {
        const storage = memoryStorage();
        storage.setItem('cse2026-exam-history-v1', '{not json');
        expect(loadHistory(storage)).toEqual([]);
    });
});
