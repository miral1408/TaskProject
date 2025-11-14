const BASE = 'https://newsapi.org/v2/top-headlines';
const API_KEY = 'c9746ae045f0493fbe7126418a0eb6de'; 


export async function fetchTopHeadlines() {
    const url = `${BASE}?country=us&category=business&apiKey=${API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`API error: ${res.status} ${text}`);
    }
    return res.json();
}