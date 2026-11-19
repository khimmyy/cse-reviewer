import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { sectionStats } from '../store';

export function groupByCategory(sections) {
    const groups = [];
    sections.forEach((s) => {
        const last = groups[groups.length - 1];
        if (last && last.category === s.category) last.items.push(s);
        else groups.push({ category: s.category, items: [s] });
    });
    return groups;
}

export default function Sidebar({ sections, state }) {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const groups = groupByCategory(sections);

    return (
        <aside className="rail">
            <p className="brand">CSE Practice <span>2026</span></p>
            <p className="sub">Practice test · Professional and Sub-Professional</p>

            <select className="picker" id="picker" aria-label="Go to section" value={pathname} onChange={(e) => navigate(e.target.value)}>
                <option value="/">Overview</option>
                <option value="/exam">Mock exam (timed)</option>
                {groups.map((g) => (
                    <optgroup key={g.category} label={g.category}>
                        {g.items.map((s) => {
                            const x = sectionStats(state, s.slug);
                            return <option key={s.slug} value={`/section/${s.slug}`}>{s.title} ({x.answered}/{s.total})</option>;
                        })}
                    </optgroup>
                ))}
            </select>

            <nav className="nav" aria-label="Sections">
                <NavLink to="/" end><span>Overview</span></NavLink>
                <NavLink to="/exam"><span>Mock exam</span><span className="ct">timed</span></NavLink>
                {groups.map((g) => (
                    <React.Fragment key={g.category}>
                        <div className="cat">{g.category}</div>
                        {g.items.map((s) => {
                            const x = sectionStats(state, s.slug);
                            return (
                                <NavLink key={s.slug} to={`/section/${s.slug}`}>
                                    <span>{s.title}</span>
                                    <span className={'ct' + (x.answered === s.total ? ' done' : '')}>{x.answered}/{s.total}</span>
                                </NavLink>
                            );
                        })}
                    </React.Fragment>
                ))}
            </nav>
        </aside>
    );
}
