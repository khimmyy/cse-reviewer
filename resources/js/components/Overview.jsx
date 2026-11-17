import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { sectionStats } from '../store';
import { groupByCategory } from './Sidebar';

export default function Overview({ sections, progress }) {
    const { state, resetAll } = progress;
    const [armed, setArmed] = useState(false);

    let total = 0, answered = 0, graded = 0, correct = 0;
    sections.forEach((s) => {
        const x = sectionStats(state, s.slug);
        total += s.total; answered += x.answered; graded += x.graded; correct += x.correct;
    });

    return (
        <>
            <h1>Civil Service Exam practice test</h1>
            <p className="dir">
                {total} questions written to cover the CSC Career Service Examination scope, grouped by subtest.
                Pick a section and answer by clicking a choice, or <Link to="/exam">take a timed mock exam</Link>.
                Your progress is kept in this browser.
            </p>

            <div className="tiles">
                <div className="tile"><b>{answered} / {total}</b><span>questions answered</span></div>
                <div className="tile"><b>{correct}</b><span>correct so far</span></div>
                <div className="tile"><b>{graded ? Math.round((correct / graded) * 100) : 0}%</b><span>accuracy (80% is the passing mark)</span></div>
            </div>

            {groupByCategory(sections).map((g) => (
                <React.Fragment key={g.category}>
                    <h2 className="cat2">{g.category}</h2>
                    <div className="grid">
                        {g.items.map((s) => {
                            const x = sectionStats(state, s.slug);
                            return (
                                <Link key={s.slug} className="card" to={`/section/${s.slug}`}>
                                    <span className="t">{s.title}</span>
                                    <span className="m">{x.answered} of {s.total} answered{x.graded ? ` · ${x.correct} correct` : ''}</span>
                                    <span className="meter"><i style={{ width: `${(x.answered / s.total) * 100}%` }} /></span>
                                </Link>
                            );
                        })}
                    </div>
                </React.Fragment>
            ))}

            <div className="foot">
                <button type="button" className="btn" onClick={() => { if (armed) { resetAll(); setArmed(false); } else setArmed(true); }}>
                    {armed ? 'Click again to erase everything' : 'Erase all my answers'}
                </button>
            </div>
            <p className="hint">
                Verbal, Numerical and General Information appear on both levels. Analytical Ability is for the
                Professional level only, and Clerical Ability for the Sub-Professional level only.
            </p>
        </>
    );
}
