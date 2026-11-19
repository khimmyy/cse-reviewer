import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ExamPage, { RUN_KEY } from './ExamPage';
import { HISTORY_KEY } from '../exam/logic';

const exam = {
    level: 'professional', title: 'Professional', minutes: 190, passing_rate: 80, total: 2,
    parts: [{
        key: 'verbal', title: 'Verbal Ability',
        sections: [{
            slug: 'synonyms', title: 'Synonyms', directions: 'Pick one.', monospace: false, fixed_order: false, passages: [],
            questions: [
                { id: 'synonyms-1', number: 1, passage_id: null, stem: 'First question', options: ['w', 'x', 'y', 'z'], image: null, option_images: null },
                { id: 'synonyms-2', number: 2, passage_id: null, stem: 'Second question', options: ['p', 'q', 'r', 's'], image: null, option_images: null },
            ],
        }],
    }],
};

const gradeResponse = {
    correct: 1, total: 2, percent: 50, passed: false,
    parts: [{ key: 'verbal', title: 'Verbal Ability', correct: 1, total: 2 }],
    sections: [{ slug: 'synonyms', title: 'Synonyms', correct: 1, total: 2 }],
    results: {
        'synonyms-1': { choice: 2, correct: true, answer: 2, alt_answer: null, note: null },
        'synonyms-2': { choice: null, correct: false, answer: 0, alt_answer: null, note: null },
    },
};

function startRun({ secondsLeft, order = null }) {
    const now = Date.now();
    localStorage.setItem(RUN_KEY, JSON.stringify({
        level: 'professional', exam, startedAt: now - 1000, deadline: now + secondsLeft * 1000,
        order, picks: {}, flags: {}, result: null,
    }));
}

const renderPage = () => render(<MemoryRouter><ExamPage /></MemoryRouter>);
const tick = (ms) => act(() => vi.advanceTimersByTimeAsync(ms));

describe('mock exam timer', () => {
    let fetchMock;

    beforeEach(() => {
        vi.useFakeTimers();
        localStorage.clear();
        window.scrollTo = vi.fn();
        Element.prototype.scrollIntoView = vi.fn();
        fetchMock = vi.fn(async () => ({ ok: true, json: async () => gradeResponse }));
        globalThis.fetch = fetchMock;
    });

    afterEach(() => {
        cleanup();
        vi.useRealTimers();
    });

    it('counts down and does not submit before the deadline', async () => {
        startRun({ secondsLeft: 10 });
        renderPage();
        expect(screen.getByRole('timer').textContent).toBe('0:00:10');
        await tick(4000);
        expect(screen.getByRole('timer').textContent).toBe('0:00:06');
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it('locks and submits automatically when time runs out, sending what was answered', async () => {
        startRun({ secondsLeft: 3 });
        renderPage();
        fireEvent.click(screen.getAllByRole('button', { name: /y/ })[0]); // third choice of question 1

        await tick(4000);

        expect(fetchMock).toHaveBeenCalledTimes(1);
        const [url, init] = fetchMock.mock.calls[0];
        expect(url).toBe('/api/exams/professional/grade');
        expect(JSON.parse(init.body)).toEqual({ question_ids: ['synonyms-1', 'synonyms-2'], answers: { 'synonyms-1': 2 } });

        expect(screen.getByText(/closed automatically when time ran out/)).toBeTruthy();
        expect(document.querySelector('.result .big').textContent).toBe('50%');
        expect(screen.getAllByRole('button', { name: /^[a-d]/ }).every((b) => b.disabled)).toBe(true);
        expect(JSON.parse(localStorage.getItem(RUN_KEY)).endedBy).toBe('time');
        expect(JSON.parse(localStorage.getItem(HISTORY_KEY))).toHaveLength(1);
    });

    it('submits at once when the page is opened after the deadline has passed', async () => {
        startRun({ secondsLeft: -60 });
        renderPage();
        await tick(10);
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(screen.getByText(/closed automatically/)).toBeTruthy();
    });

    it('stores original choice indexes when choices are shown shuffled', async () => {
        // Shown order for question 1 is [3, 2, 1, 0]: the first button shown is original choice 3 ("z").
        startRun({ secondsLeft: 100, order: { 'synonyms-1': [3, 2, 1, 0], 'synonyms-2': [0, 1, 2, 3] } });
        renderPage();
        const first = screen.getAllByRole('button', { name: /z/ })[0];
        fireEvent.click(first);
        expect(JSON.parse(localStorage.getItem(RUN_KEY)).picks).toEqual({ 'synonyms-1': 3 });
    });

    it('announces the time left for screen readers', async () => {
        startRun({ secondsLeft: 60 + 2 });
        renderPage();
        await tick(3000);
        expect(screen.getByRole('status').textContent).toBe('1 minute left.');
    });

    it('lets you flag a question and shows it in the navigator', async () => {
        startRun({ secondsLeft: 100 });
        renderPage();
        fireEvent.click(screen.getByRole('button', { name: 'Flag question 2 to come back to' }));
        fireEvent.click(screen.getByRole('button', { name: 'Questions' }));
        expect(screen.getByRole('button', { name: 'Question 2: not answered, flagged' })).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Question 1: not answered' })).toBeTruthy();
    });
});
