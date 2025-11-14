import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchTopHeadlines } from '../api/newsApi';

export const ArticlesContext = createContext();

export function ArticlesProvider({ children }) {
  const [articles, setArticles] = useState([]);
  const [archived, setArchived] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const ARCHIVE_KEY = '@archived_articles_v1';

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(ARCHIVE_KEY);
        if (raw) setArchived(JSON.parse(raw));
      } catch (e) {
        console.warn('Failed to load archived items', e);
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(ARCHIVE_KEY, JSON.stringify(archived)).catch(err =>
      console.warn(err)
    );
  }, [archived]);

  const loadArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTopHeadlines();
      const archivedUrls = new Set(archived.map(a => a.url));
      const active = (data.articles || []).filter(a => !archivedUrls.has(a.url));
      setArticles(active);
    } catch (err) {
      setError(err.message || 'Failed to fetch articles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const archiveItem = item => {
    setArticles(prev => prev.filter(a => a.url !== item.url));
    setArchived(prev => [item, ...prev]);
  };

  const restoreItem = item => {
    setArchived(prev => prev.filter(a => a.url !== item.url));
    setArticles(prev => [item, ...prev]);
  };

  return (
    <ArticlesContext.Provider
      value={{
        articles,
        archived,
        loading,
        error,
        loadArticles,
        archiveItem,
        restoreItem
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}
