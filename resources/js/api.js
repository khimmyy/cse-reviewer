async function request(url, options = {}) {
    const res = await fetch(url, {
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        ...options,
    });
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    return res.json();
}

export const getSections = () => request('/api/sections');
export const getSection = (slug) => request(`/api/sections/${slug}`);
export const checkAnswers = (slug, answers) =>
    request(`/api/sections/${slug}/check`, { method: 'POST', body: JSON.stringify({ answers }) });

export const getExams = () => request('/api/exams');
export const getExam = (level) => request(`/api/exams/${level}`);
export const gradeExam = (level, questionIds, answers) =>
    request(`/api/exams/${level}/grade`, { method: 'POST', body: JSON.stringify({ question_ids: questionIds, answers }) });
