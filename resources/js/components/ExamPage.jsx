import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getExam, getExams, gradeExam } from '../api';
import {
    addToHistory, allQuestions, clearHistory, clock, dueAnnouncement, duration, historyEntry, loadHistory,
    makeChoiceOrder, partTrends, shownQuestion, shownResult, toOriginal, toShown, weakSections,
} from '../exam/logic';
import Question from './Question';

// A running or finished mock exam is kept in localStorage, so a refresh or a visit to another page
// does not reset it. The clock runs from a fixed deadline, like the real exam: leaving does not pause it.
// Shape: { level, exam, startedAt, deadline, order: {qid: [original indexes as shown]}, picks: {qid: original index},
//          flags: {qid: true}, result, endedBy: 'you' | 'time', endedAt }
// v3: questions are keyed by stable keys, and choices may be shown shuffled.
export const RUN_KEY = 'cse2026-exam-v3';

function loadRun() {
    try { return JSON.parse(localStorage.getItem(RUN_KEY)); } catch (e) { return null; }
}
function saveRun(run) {
    try { run ? localStorage.setItem(RUN_KEY, JSON.stringify(run)) : localStorage.removeItem(RUN_KEY); } catch (e) { /* ignore */ }
}

export default function ExamPage() {
    const [run, setRunState] = useState(loadRun);
    const setRun = useCallback((next) => setRunState((cur) => {
        const value = typeof next === 'function' ? next(cur) : next;
        saveRun(value);
        return value;
    }), []);

    if (!run) return <ExamStart onStart={setRun} />;
    return <ExamRun run={run} setRun={setRun} />;
}

// ---- start screen -------------------------------------------------------------------------------

function ExamStart({ onStart }) {
    const [info, setInfo] = useState(null);
    const [error, setError] = useState(null);
    const [starting, setStarting] = useState(null);
    const [shuffle, setShuffle] = useState(true);
    const [history, setHistory] = useState(loadHistory);

    useEffect(() => { getExams().then(setInfo).catch((e) => setError(e.message)); }, []);

    const start = async (level) => {
        setStarting(level);
        try {
            const exam = await getExam(level);
            const now = Date.now();
            onStart({
                level, exam, startedAt: now, deadline: now + exam.minutes * 60000,
                order: shuffle ? makeChoiceOrder(exam) : null, picks: {}, flags: {}, result: null,
            });
            window.scrollTo(0, 0);
        } catch (e) {
            setError(e.message);
            setStarting(null);
        }
    };

    if (error) return <p className="error">Could not load the exam: {error}</p>;
    if (!info) return <p className="loading">Loading…</p>;

    return (
        <>
            <h1>Take a mock exam</h1>
            <p className="dir">
                A timed test built like the Career Service Examination pen-and-paper test (CSE-PPT). Questions are drawn
                at random from this question bank each time. When the time runs out, the exam closes and is checked
                automatically. You need {info.passing_rate}% to pass.
            </p>

            <div className="levels">
                {info.levels.map((l) => (
                    <section key={l.key} className="level">
                        <h2>{l.title}</h2>
                        <p className="lm">{l.total} items · {duration(l.minutes * 60000)}</p>
                        <table className="parts">
                            <tbody>
                                {l.parts.map((p) => <tr key={p.key}><th>{p.title}</th><td>{p.total}</td></tr>)}
                            </tbody>
                        </table>
                        <button type="button" className="btn pri" disabled={!!starting} onClick={() => start(l.key)}>
                            {starting === l.key ? 'Preparing…' : `Start ${l.title} exam`}
                        </button>
                    </section>
                ))}
            </div>

            <label className="tg">
                <input type="checkbox" checked={shuffle} onChange={(e) => setShuffle(e.target.checked)} />
                Shuffle the order of the choices
            </label>

            <ExamHistory history={history} onClear={() => setHistory(clearHistory())} />

            <p className="hint">
                Item totals and time limits follow CSC Examination Advisory No. 02, s. 2026: 150 items in 3 hours
                10 minutes (Professional) and 145 items in 2 hours 40 minutes (Sub-Professional). The real test also
                has a 20-item personal-data questionnaire that is not scored, which is left out here. The CSC does
                not publish how many items come from each subject, so the split above is an estimate. Your real
                rating may also be computed differently from this simple percentage.
            </p>
        </>
    );
}

function ExamHistory({ history, onClear }) {
    const [armed, setArmed] = useState(false);
    if (!history.length) return null;
    const levels = [...new Set(history.map((h) => h.level))];

    return (
        <section className="history">
            <h2 className="part-h">Your past exams</h2>
            <div className="tw">
                <table className="parts">
                    <thead><tr><th>Date</th><th>Level</th><th>Score</th><th>Result</th><th>Time used</th></tr></thead>
                    <tbody>
                        {history.slice(0, 10).map((h) => (
                            <tr key={h.id}>
                                <th>{new Date(h.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</th>
                                <td>{h.title}</td>
                                <td>{h.percent}%</td>
                                <td className={h.passed ? 'ok-t' : 'bad-t'}>{h.passed ? 'Passed' : 'Not yet'}</td>
                                <td>{h.endedBy === 'time' ? 'Ran out' : duration(h.usedMs)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {levels.map((level) => {
                const trends = partTrends(history, level);
                const title = history.find((h) => h.level === level).title;
                return (
                    <div key={level} className="trend">
                        <h3 className="sec-h">{title}: score per part, oldest to newest (last 5)</h3>
                        <table className="parts">
                            <tbody>
                                {trends.map((t) => {
                                    const first = t.scores[0], last = t.scores[t.scores.length - 1];
                                    const dir = t.scores.length < 2 ? '' : last > first ? ' up' : last < first ? ' down' : '';
                                    return (
                                        <tr key={t.key}>
                                            <th>{t.title}</th>
                                            <td>{t.scores.map((s) => `${s}%`).join(' → ')}</td>
                                            <td className={'trend-dir' + dir}>{dir === ' up' ? '▲ improving' : dir === ' down' ? '▼ dropping' : ''}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                );
            })}

            <button type="button" className="btn" onClick={() => { if (armed) { onClear(); setArmed(false); } else setArmed(true); }} onBlur={() => setArmed(false)}>
                {armed ? 'Click again to clear history' : 'Clear history'}
            </button>
        </section>
    );
}

// ---- running and finished exam --------------------------------------------------------------------

function ExamRun({ run, setRun }) {
    const { exam, picks, result, order } = run;
    const flags = run.flags || {};
    const questions = useMemo(() => allQuestions(exam), [exam]);
    const finished = !!result;
    const [now, setNow] = useState(Date.now());
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const [armed, setArmed] = useState(false);
    const [navOpen, setNavOpen] = useState(false);
    const [filter, setFilter] = useState('all'); // after finishing: 'all' or 'wrong'
    const [announcement, setAnnouncement] = useState('');
    const announced = useRef(new Set());
    const submitting = useRef(false);

    const remaining = run.deadline - now;
    const timeUp = remaining <= 0;
    const answered = questions.filter((q) => picks[q.id] !== undefined).length;

    const submit = useCallback(async (endedBy) => {
        if (submitting.current) return;
        submitting.current = true;
        setBusy(true);
        setError(null);
        try {
            const res = await gradeExam(run.level, questions.map((q) => q.id), picks);
            setRun((cur) => ({ ...cur, result: res, endedBy, endedAt: Math.min(Date.now(), cur.deadline) }));
            window.scrollTo(0, 0);
        } catch (e) {
            setError(e.message);
            submitting.current = false;
        } finally {
            setBusy(false);
        }
    }, [run.level, questions, picks, setRun]);

    // Save each finished exam to the history once.
    useEffect(() => {
        if (finished && !run.inHistory) {
            addToHistory(historyEntry(run));
            setRun((cur) => ({ ...cur, inHistory: true }));
        }
    }, [finished, run, setRun]);

    // Tick every second while the exam is open; close it the moment the deadline passes.
    useEffect(() => {
        if (finished) return undefined;
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, [finished]);

    // Auto-submit once; if that request fails, the "Try again" button takes over.
    const autoSubmitted = useRef(false);
    useEffect(() => {
        if (!finished && timeUp && !autoSubmitted.current) {
            autoSubmitted.current = true;
            setAnnouncement('Time is up. Your answers are being checked.');
            submit('time');
        }
    }, [finished, timeUp, submit]);

    // Tell screen-reader users how much time is left at 30, 10, 5 and 1 minute.
    useEffect(() => {
        if (finished) return;
        const due = dueAnnouncement(remaining, announced.current);
        if (due) {
            announced.current.add(due.minutes);
            setAnnouncement(due.text);
        }
    }, [remaining, finished]);

    const pick = (q, shown) => {
        if (finished || timeUp) return;
        setRun((cur) => ({ ...cur, picks: { ...cur.picks, [q.id]: toOriginal(cur.order, q, shown) } }));
    };
    const toggleFlag = (qid) => setRun((cur) => ({ ...cur, flags: { ...(cur.flags || {}), [qid]: !(cur.flags || {})[qid] } }));
    const restart = () => setRun(null);

    const jumpTo = (n) => {
        document.getElementById(`exam-q-${n}`)?.scrollIntoView({ block: 'start' });
        document.querySelector(`#exam-q-${n} button.opt`)?.focus({ preventScroll: true });
    };
    const firstUnanswered = questions.findIndex((q) => picks[q.id] === undefined);

    let n = 0;
    const statusOf = (q) => {
        if (finished) return result.results[q.id]?.correct ? 'right' : 'wrong';
        return picks[q.id] !== undefined ? 'done' : 'todo';
    };

    return (
        <>
            <h1>{exam.title} mock exam</h1>
            <p className="sr-only" aria-live="polite" role="status">{announcement}</p>

            {!finished && (
                <div className={'bar exam-bar' + (remaining < 60000 ? ' crit' : remaining < 600000 ? ' warn' : '')}>
                    <span className="timer" role="timer" aria-label={`Time left ${clock(remaining)}`}>{clock(remaining)}</span>
                    <span className="score">{answered} / {questions.length} answered</span>
                    <span className="meter"><i style={{ width: `${(answered / questions.length) * 100}%` }} /></span>
                    <button type="button" className="btn" aria-expanded={navOpen} aria-controls="exam-nav" onClick={() => setNavOpen((o) => !o)}>
                        {navOpen ? 'Hide questions' : 'Questions'}
                    </button>
                    {firstUnanswered >= 0 && !timeUp && (
                        <button type="button" className="btn" onClick={() => jumpTo(firstUnanswered + 1)}>Next blank</button>
                    )}
                    {timeUp ? (
                        <span className="score">{busy ? 'Time is up. Checking your answers…' : 'Time is up.'}</span>
                    ) : (
                        <button type="button" className="btn pri" disabled={busy}
                            onClick={() => { if (armed) submit('you'); else setArmed(true); }}
                            onBlur={() => setArmed(false)}>
                            {busy ? 'Checking…' : armed
                                ? (answered < questions.length ? `Submit with ${questions.length - answered} blank?` : 'Click again to submit')
                                : 'Submit exam'}
                        </button>
                    )}
                    {error && (
                        <span className="error-inline" role="alert">
                            Could not check your answers ({error}).{' '}
                            <button type="button" className="btn" onClick={() => submit(timeUp ? 'time' : 'you')}>Try again</button>
                        </span>
                    )}
                    {navOpen && (
                        <ExamNavigator id="exam-nav" questions={questions} statusOf={statusOf} flags={flags}
                            onJump={(k) => { jumpTo(k); }} />
                    )}
                </div>
            )}

            {finished && (
                <>
                    <ExamResult run={run} onRestart={restart} />
                    <div className="bar">
                        <span className="score">Review:</span>
                        <label className="tg"><input type="radio" name="filter" checked={filter === 'all'} onChange={() => setFilter('all')} /> All items</label>
                        <label className="tg"><input type="radio" name="filter" checked={filter === 'wrong'} onChange={() => setFilter('wrong')} /> Wrong and blank only ({result.total - result.correct})</label>
                        <button type="button" className="btn" aria-expanded={navOpen} onClick={() => setNavOpen((o) => !o)}>{navOpen ? 'Hide questions' : 'Questions'}</button>
                        {navOpen && <ExamNavigator id="exam-nav" questions={questions} statusOf={statusOf} flags={flags} onJump={(k) => { setFilter('all'); setTimeout(() => jumpTo(k)); }} />}
                    </div>
                </>
            )}

            {!finished && (
                <p className="dir">
                    {exam.total} items · {duration(exam.minutes * 60000)}. The exam closes by itself when the timer reaches
                    0:00:00 and whatever you have answered is checked. Unanswered items count as wrong. Use ⚑ to flag
                    items you want to come back to.
                </p>
            )}

            {exam.parts.map((part) => (
                <section key={part.key} className="exam-part" id={`part-${part.key}`}>
                    <h2 className="part-h">{part.title}</h2>
                    {part.sections.map((section) => {
                        const passages = Object.fromEntries(section.passages.map((p) => [p.id, p]));
                        let lastPassage = null;
                        const rendered = section.questions.map((q) => {
                            n += 1;
                            const res = finished ? result.results[q.id] : undefined;
                            if (finished && filter === 'wrong' && res?.correct) return null;
                            const showPassage = q.passage_id && q.passage_id !== lastPassage && passages[q.passage_id];
                            if (q.passage_id) lastPassage = q.passage_id;
                            const num = n;
                            return (
                                <React.Fragment key={q.id}>
                                    {showPassage && (
                                        <section className="pass">
                                            <h2>{passages[q.passage_id].title}</h2>
                                            <div dangerouslySetInnerHTML={{ __html: passages[q.passage_id].html }} />
                                        </section>
                                    )}
                                    <div className="exam-q" id={`exam-q-${num}`}>
                                        {!finished && (
                                            <button type="button" className={'flag-btn' + (flags[q.id] ? ' on' : '')}
                                                aria-pressed={!!flags[q.id]} aria-label={`Flag question ${num} to come back to`}
                                                onClick={() => toggleFlag(q.id)}>
                                                ⚑ {flags[q.id] ? 'Flagged' : 'Flag'}
                                            </button>
                                        )}
                                        <Question
                                            q={{ ...shownQuestion(q, order), number: num }}
                                            choice={toShown(order, q, picks[q.id])}
                                            result={shownResult(res, order, q)}
                                            locked={timeUp || busy}
                                            onPick={(c) => pick(q, c)}
                                        />
                                    </div>
                                </React.Fragment>
                            );
                        });
                        if (rendered.every((r) => r === null)) return null;
                        return (
                            <div key={section.slug} className={section.monospace ? 'mono' : ''}>
                                <h3 className="sec-h">{section.title}</h3>
                                <p className="dir">{section.directions}</p>
                                {rendered}
                            </div>
                        );
                    })}
                </section>
            ))}

            {finished && (
                <div className="foot">
                    <button type="button" className="btn pri" onClick={restart}>Take another exam</button>
                </div>
            )}
        </>
    );
}

function ExamNavigator({ id, questions, statusOf, flags, onJump }) {
    return (
        <nav id={id} className="exam-nav" aria-label="Jump to a question">
            <div className="nav-grid">
                {questions.map((q, i) => {
                    const status = statusOf(q);
                    return (
                        <button key={q.id} type="button" className={`nq ${status}${flags[q.id] ? ' flagged' : ''}`}
                            aria-label={`Question ${i + 1}: ${{ done: 'answered', todo: 'not answered', right: 'correct', wrong: 'wrong' }[status]}${flags[q.id] ? ', flagged' : ''}`}
                            onClick={() => onJump(i + 1)}>
                            {i + 1}
                        </button>
                    );
                })}
            </div>
            <p className="nav-key">
                <span className="nq done">1</span> answered <span className="nq todo">1</span> blank <span className="nq todo flagged">1</span> flagged
            </p>
        </nav>
    );
}

function ExamResult({ run, onRestart }) {
    const { result } = run;
    const weak = weakSections(result.sections, run.exam.passing_rate);
    return (
        <section className={'result ' + (result.passed ? 'pass-ok' : 'pass-no')}>
            <p className="verdict-big">{result.passed ? 'Passed' : 'Not yet passing'}</p>
            <p className="big">{result.percent}%</p>
            <p>
                {result.correct} of {result.total} correct · passing mark {run.exam.passing_rate}% ·{' '}
                {run.endedBy === 'time' ? 'closed automatically when time ran out' : `finished in ${duration(run.endedAt - run.startedAt)}`}
            </p>
            <table className="parts">
                <thead><tr><th>Part</th><th>Correct</th><th>Score</th></tr></thead>
                <tbody>
                    {result.parts.map((p) => (
                        <tr key={p.key}>
                            <th>{p.title}</th>
                            <td>{p.correct} / {p.total}</td>
                            <td>{p.total ? Math.round((p.correct / p.total) * 100) : 0}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {weak.length > 0 && (
                <div className="weak">
                    <p><b>Practice your weak areas:</b></p>
                    <ul>
                        {weak.map((s) => (
                            <li key={s.slug}><Link to={`/section/${s.slug}`}>{s.title}</Link> — {s.correct} of {s.total} correct ({s.percent}%)</li>
                        ))}
                    </ul>
                </div>
            )}
            <p className="hint">Scroll down to review the items with the correct answers.</p>
            <button type="button" className="btn" onClick={onRestart}>Take another exam</button>
        </section>
    );
}
