// Pure helpers for the mock exam, kept free of React so they can be unit-tested.

export const PASSING_DEFAULT = 80;

/** "2:39:05" from milliseconds left (never negative, rounds up so 0:00:00 means time is really up). */
export function clock(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/** "3 h 10 min" or "45 min". */
export function duration(ms) {
    const m = Math.round(ms / 60000);
    return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}

export const allQuestions = (exam) => exam.parts.flatMap((p) => p.sections.flatMap((s) => s.questions));

// ---- shuffled choices ---------------------------------------------------------------------------
// order[qid] lists original choice indexes in the order they are shown: order[qid][shown] = original.
// Picks are always stored and graded as ORIGINAL indexes; only the display uses the shuffled order.

export function makeChoiceOrder(exam, rand = Math.random) {
    const order = {};
    for (const part of exam.parts) {
        for (const section of part.sections) {
            for (const q of section.questions) {
                const idx = q.options.map((_, i) => i);
                if (!section.fixed_order) {
                    for (let i = idx.length - 1; i > 0; i--) {
                        const j = Math.floor(rand() * (i + 1));
                        [idx[i], idx[j]] = [idx[j], idx[i]];
                    }
                }
                order[q.id] = idx;
            }
        }
    }
    return order;
}

const identity = (n) => Array.from({ length: n }, (_, i) => i);
const orderFor = (order, q) => (order && order[q.id]) || identity(q.options.length);

/** The question as shown: choices (and choice pictures) rearranged. */
export function shownQuestion(q, order) {
    const o = orderFor(order, q);
    return {
        ...q,
        options: o.map((i) => q.options[i]),
        option_images: q.option_images ? o.map((i) => q.option_images[i]) : q.option_images,
        option_image_widths: q.option_image_widths ? o.map((i) => q.option_image_widths[i]) : q.option_image_widths,
    };
}

export const toOriginal = (order, q, shown) => orderFor(order, q)[shown];
export const toShown = (order, q, original) => (original === undefined || original === null ? original : orderFor(order, q).indexOf(original));

/** A grading result rewritten so its answer indexes point at the shown positions. */
export function shownResult(result, order, q) {
    if (!result) return result;
    return {
        ...result,
        choice: toShown(order, q, result.choice),
        answer: toShown(order, q, result.answer),
        alt_answer: toShown(order, q, result.alt_answer),
    };
}

// ---- time announcements for screen readers ------------------------------------------------------
export const ANNOUNCE_AT_MINUTES = [30, 10, 5, 1];

/**
 * The announcement due now, if any. A threshold is due during the 15 seconds after the clock passes it,
 * so reloading the page later does not replay old announcements. `done` holds thresholds already said.
 */
export function dueAnnouncement(remainingMs, done = new Set()) {
    for (const min of ANNOUNCE_AT_MINUTES) {
        const at = min * 60000;
        if (!done.has(min) && remainingMs <= at && remainingMs > at - 15000) {
            return { minutes: min, text: `${min} minute${min > 1 ? 's' : ''} left.` };
        }
    }
    return null;
}

// ---- weak areas ---------------------------------------------------------------------------------
/** Sections below the passing mark, lowest first (at most `limit`). */
export function weakSections(sections = [], passing = PASSING_DEFAULT, limit = 3) {
    return sections
        .filter((s) => s.total > 0)
        .map((s) => ({ ...s, percent: Math.round((s.correct / s.total) * 100) }))
        .filter((s) => s.percent < passing)
        .sort((a, b) => a.percent - b.percent || b.total - a.total)
        .slice(0, limit);
}

// ---- history ------------------------------------------------------------------------------------
export const HISTORY_KEY = 'cse2026-exam-history-v1';
const HISTORY_LIMIT = 30;

export function loadHistory(storage = globalThis.localStorage) {
    try {
        const h = JSON.parse(storage.getItem(HISTORY_KEY));
        return Array.isArray(h) ? h : [];
    } catch (e) {
        return [];
    }
}

export function addToHistory(entry, storage = globalThis.localStorage) {
    const next = [entry, ...loadHistory(storage)].slice(0, HISTORY_LIMIT);
    try { storage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch (e) { /* storage full or unavailable */ }
    return next;
}

export function clearHistory(storage = globalThis.localStorage) {
    try { storage.removeItem(HISTORY_KEY); } catch (e) { /* ignore */ }
    return [];
}

/** The summary saved for one finished exam. */
export function historyEntry(run) {
    const { result } = run;
    return {
        id: run.startedAt,
        level: run.level,
        title: run.exam.title,
        date: run.endedAt,
        percent: result.percent,
        passed: result.passed,
        correct: result.correct,
        total: result.total,
        usedMs: run.endedAt - run.startedAt,
        endedBy: run.endedBy,
        parts: result.parts.map((p) => ({ key: p.key, title: p.title, percent: p.total ? Math.round((p.correct / p.total) * 100) : 0 })),
    };
}

/** For each part, its scores from oldest to newest across attempts of one level (last `limit`). */
export function partTrends(history, level, limit = 5) {
    const attempts = history.filter((h) => h.level === level).slice(0, limit).reverse();
    const trends = {};
    for (const a of attempts) {
        for (const p of a.parts) {
            (trends[p.key] ||= { title: p.title, scores: [] }).scores.push(p.percent);
        }
    }
    return Object.entries(trends).map(([key, t]) => ({ key, ...t }));
}
