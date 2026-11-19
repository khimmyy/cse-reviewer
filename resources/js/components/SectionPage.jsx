import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { checkAnswers, getSection } from '../api';
import { sectionStats } from '../store';
import Question from './Question';

export default function SectionPage({ sections, progress }) {
    const { slug } = useParams();
    const { state, pick, addResults, resetSection, setInstant } = progress;
    const [section, setSection] = useState(null);
    const [error, setError] = useState(null); // the section could not be loaded
    const [gradeError, setGradeError] = useState(null); // checking answers failed; the page stays usable
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        setSection(null);
        setError(null);
        setGradeError(null);
        window.scrollTo(0, 0);
        getSection(slug).then(setSection).catch((e) => setError(e.message));
    }, [slug]);

    if (error) return <p className="error">Could not load this section: {error}</p>;
    if (!section) return <p className="loading">Loading…</p>;

    const mine = state.sections[slug] || { picks: {}, results: {} };
    const stats = sectionStats(state, slug);
    const total = section.questions.length;
    const ungraded = Object.keys(mine.picks).filter((id) => !mine.results[id]);

    const grade = async (answers) => {
        setBusy(true);
        setGradeError(null);
        try {
            const { results } = await checkAnswers(slug, answers);
            addResults(slug, results);
        } catch (e) {
            setGradeError(e.message);
        } finally {
            setBusy(false);
        }
    };

    const onPick = (q, choice) => {
        pick(slug, q.id, choice);
        if (state.instant) grade({ [q.id]: choice });
    };

    const checkAll = () => {
        const answers = {};
        ungraded.forEach((id) => { answers[id] = mine.picks[id]; });
        grade(answers).then(() => window.scrollTo(0, 0));
    };

    const passages = Object.fromEntries(section.passages.map((p) => [p.id, p]));
    const index = sections.findIndex((s) => s.slug === slug);
    const prev = sections[index - 1];
    const next = sections[index + 1];
    let lastPassage = null;

    return (
        <>
            <h1>{section.title}</h1>
            <p className="dir">{section.directions}</p>

            <div className="bar">
                <span className="score">
                    {stats.answered} / {total} answered
                    {stats.graded > 0 && <> · <b>{stats.correct} correct ({Math.round((stats.correct / stats.graded) * 100)}%)</b></>}
                </span>
                <span className="meter"><i style={{ width: `${(stats.answered / total) * 100}%` }} /></span>
                <label className="tg">
                    <input type="checkbox" id="instant" checked={state.instant} onChange={(e) => setInstant(e.target.checked)} />
                    Show answer right away
                </label>
                {ungraded.length > 0 && (
                    <button type="button" className="btn pri" disabled={busy} onClick={checkAll}>Check my answers</button>
                )}
                <button type="button" className="btn" onClick={() => { resetSection(slug); window.scrollTo(0, 0); }}>Retake section</button>
                {gradeError && (
                    <span className="error-inline" role="alert">
                        Could not check your answers ({gradeError}). Your choices are saved.{' '}
                        <button type="button" className="btn" disabled={busy} onClick={checkAll}>Try again</button>
                    </span>
                )}
            </div>

            <div className={section.monospace ? 'mono' : ''}>
                {section.questions.map((q) => {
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
                            <Question q={q} choice={mine.picks[q.id]} result={mine.results[q.id]} onPick={(c) => onPick(q, c)} />
                        </React.Fragment>
                    );
                })}
            </div>

            <div className="foot">
                {prev && <Link className="btn" style={{ textDecoration: 'none' }} to={`/section/${prev.slug}`}>← {prev.title}</Link>}
                {next && <Link className="btn pri" style={{ textDecoration: 'none' }} to={`/section/${next.slug}`}>{next.title} →</Link>}
                <Link className="btn" style={{ textDecoration: 'none' }} to="/">Overview</Link>
            </div>
        </>
    );
}
