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
