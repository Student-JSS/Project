import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'wall-calendar-notes';

const getInitialNotes = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

const saveNotes = (notes) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    console.warn('Failed to save notes:', e);
  }
};

export function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState(getInitialNotes);
  const [selectionMode, setSelectionMode] = useState('start');

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const goToPreviousMonth = useCallback(() => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  }, []);

  const handleDateClick = useCallback((date) => {
    if (selectionMode === 'start') {
      setStartDate(date);
      setEndDate(null);
      setSelectionMode('end');
    } else {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
      setSelectionMode('start');
    }
  }, [selectionMode, startDate]);

  const isDateInRange = useCallback((date) => {
    if (!startDate || !endDate) return false;
    return date > startDate && date < endDate;
  }, [startDate, endDate]);

  const isStartDate = useCallback((date) => {
    if (!startDate) return false;
    return date.toDateString() === startDate.toDateString();
  }, [startDate]);

  const isEndDate = useCallback((date) => {
    if (!endDate) return false;
    return date.toDateString() === endDate.toDateString();
  }, [endDate]);

  const addNote = useCallback((dateKey, note) => {
    setNotes(prev => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), { id: Date.now(), text: note }]
    }));
  }, []);

  const deleteNote = useCallback((dateKey, noteId) => {
    setNotes(prev => ({
      ...prev,
      [dateKey]: (prev[dateKey] || []).filter(n => n.id !== noteId)
    }));
  }, []);

  const updateNote = useCallback((dateKey, noteId, newText) => {
    setNotes(prev => ({
      ...prev,
      [dateKey]: (prev[dateKey] || []).map(n =>
        n.id === noteId ? { ...n, text: newText } : n
      )
    }));
  }, []);

  const formatDateKey = useCallback((date) => {
    return date.toISOString().split('T')[0];
  }, []);

  return {
    currentDate,
    startDate,
    endDate,
    notes,
    selectionMode,
    goToPreviousMonth,
    goToNextMonth,
    handleDateClick,
    isDateInRange,
    isStartDate,
    isEndDate,
    addNote,
    deleteNote,
    updateNote,
    formatDateKey,
    setStartDate,
    setEndDate,
  };
}