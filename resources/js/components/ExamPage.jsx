import React, { useCallback, useEffect, useRef, useState } from 'react';
import { getExam, getExams, gradeExam } from '../api';
import Question from './Question';

// A running or finished mock exam is kept in localStorage, so a refresh or a visit to another page
// does not reset it. The clock runs from a fixed deadline, like the real exam: leaving does not pause it.
// Shape: { level, exam, startedAt, deadline, picks: {qid: choice}, result, endedBy: 'you' | 'time', endedAt }
const KEY = 'cse2026-exam-v2';

function loadRun() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
}
function saveRun(run) {
    try { run ? localStorage.setItem(KEY, JSON.stringify(run)) : localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
}

const allQuestions = (exam) => exam.parts.flatMap((p) => p.sections.flatMap((s) => s.questions));

function clock(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}
const duration = (ms) => {
    const m = Math.round(ms / 60000);
    return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
};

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

function ExamStart({ onStart }) {
    const [info, setInfo] = useState(null);
    const [error, setError] = useState(null);
    const [starting, setStarting] = useState(null);

    useEffect(() => { getExams().then(setInfo).catch((e) => setError(e.message)); }, []);

    const start = async (level) => {
        setStarting(level);
        try {
            const exam = await getExam(level);
            const now = Date.now();
            onStart({ level, exam, startedAt: now, deadline: now + exam.minutes * 60000, picks: {}, result: null });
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

function ExamRun({ run, setRun }) {
    const { exam, picks, result } = run;
    const questions = allQuestions(exam);
    const finished = !!result;
    const [now, setNow] = useState(Date.now());
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const [armed, setArmed] = useState(false);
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
            submit('time');
        }
    }, [finished, timeUp, submit]);

    const pick = (qid, choice) => {
        if (finished || timeUp) return;
        setRun((cur) => ({ ...cur, picks: { ...cur.picks, [qid]: choice } }));
    };

    const restart = () => setRun(null);
    let n = 0;

    return (
        <>
            <h1>{exam.title} mock exam</h1>

            {!finished && (
                <div className={'bar exam-bar' + (remaining < 60000 ? ' crit' : remaining < 600000 ? ' warn' : '')}>
                    <span className="timer" role="timer" aria-label="Time left">{clock(remaining)}</span>
                    <span className="score">{answered} / {questions.length} answered</span>
                    <span className="meter"><i style={{ width: `${(answered / questions.length) * 100}%` }} /></span>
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
                        <span className="error-inline">
                            Could not check your answers ({error}).{' '}
                            <button type="button" className="btn" onClick={() => submit(run.endedBy || (timeUp ? 'time' : 'you'))}>Try again</button>
                        </span>
                    )}
                </div>
            )}

            {finished && <ExamResult run={run} onRestart={restart} />}

            {!finished && (
                <p className="dir">
                    {exam.total} items · {duration(exam.minutes * 60000)}. The exam closes by itself when the timer reaches
                    0:00:00 and whatever you have answered is checked. Unanswered items count as wrong.
                </p>
            )}

            {exam.parts.map((part) => (
                <section key={part.key} className="exam-part" id={`part-${part.key}`}>
                    <h2 className="part-h">{part.title}</h2>
                    {part.sections.map((section) => {
                        const passages = Object.fromEntries(section.passages.map((p) => [p.id, p]));
                        let lastPassage = null;
                        return (
                            <div key={section.slug} className={section.monospace ? 'mono' : ''}>
                                <h3 className="sec-h">{section.title}</h3>
                                <p className="dir">{section.directions}</p>
                                {section.questions.map((q) => {
                                    n += 1;
                                    const showPassage = q.passage_id && q.passage_id !== lastPassage && passages[q.passage_id];
                                    if (q.passage_id) lastPassage = q.passage_id;
                                    return (
                                        <React.Fragment key={q.id}>
                                            {showPassage && (
                                                <section className="pass">
                                                    <h2>{passages[q.passage_id].title}</h2>
                                                    <div dangerouslySetInnerHTML={{ __html: passages[q.passage_id].html }} />
                                                </section>
                                            )}
                                            <Question
                                                q={{ ...q, number: n }}
                                                choice={picks[q.id]}
                                                result={finished ? result.results[q.id] : undefined}
                                                locked={timeUp || busy}
                                                onPick={(c) => pick(q.id, c)}
                                            />
                                        </React.Fragment>
                                    );
                                })}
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

function ExamResult({ run, onRestart }) {
    const { result } = run;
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
            <p className="hint">Scroll down to review every item with the correct answers.</p>
            <button type="button" className="btn" onClick={onRestart}>Take another exam</button>
        </section>
    );
}
