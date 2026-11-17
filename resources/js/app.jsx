import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { getSections } from './api';
import { useProgress } from './store';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import SectionPage from './components/SectionPage';
import ExamPage from './components/ExamPage';

function App() {
    const [sections, setSections] = useState(null);
    const [error, setError] = useState(null);
    const progress = useProgress();

    useEffect(() => {
        getSections().then(setSections).catch((e) => setError(e.message));
    }, []);

    return (
        <div className="app">
            <Sidebar sections={sections || []} state={progress.state} />
            <main>
                {error && <p className="error">Could not load the sections: {error}. Check that the Laravel server is running and the database is seeded.</p>}
                {!error && !sections && <p className="loading">Loading…</p>}
                {sections && (
                    <Routes>
                        <Route path="/" element={<Overview sections={sections} progress={progress} />} />
                        <Route path="/exam" element={<ExamPage />} />
                        <Route path="/section/:slug" element={<SectionPage sections={sections} progress={progress} />} />
                        <Route path="*" element={<Overview sections={sections} progress={progress} />} />
                    </Routes>
                )}
            </main>
        </div>
    );
}

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);
