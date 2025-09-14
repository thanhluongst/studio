"use client";

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'it-study-vn-favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to load favorites from localStorage", error);
    }
  }, []);

  const saveFavorites = (newFavorites: string[]) => {
    try {
      setFavorites(newFavorites);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error("Failed to save favorites to localStorage", error);
    }
  };

  const addFavorite = useCallback((postId: string) => {
    saveFavorites([...favorites, postId]);
  }, [favorites]);

  const removeFavorite = useCallback((postId: string) => {
    saveFavorites(favorites.filter((id) => id !== postId));
  }, [favorites]);

  const isFavorite = useCallback((postId: string) => {
    return favorites.includes(postId);
  }, [favorites]);

  const toggleFavorite = useCallback((postId: string) => {
    if (isFavorite(postId)) {
      removeFavorite(postId);
    } else {
      addFavorite(postId);
    }
  }, [isFavorite, addFavorite, removeFavorite]);

  return { favorites, toggleFavorite, isFavorite };
};
