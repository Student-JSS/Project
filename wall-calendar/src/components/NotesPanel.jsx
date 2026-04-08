import { useState } from 'react';
import { formatDate } from '../utils/dateUtils';

export default function NotesPanel({
  startDate,
  endDate,
  notes,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  formatDateKey,
}) {
  const [noteText, setNoteText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    // Add note to start date if no range, otherwise add to all dates in range
    if (startDate && !endDate) {
      onAddNote(formatDateKey(startDate), noteText);
    } else if (startDate && endDate) {
      const start = startDate < endDate ? startDate : endDate;
      const end = startDate < endDate ? endDate : startDate;
      const current = new Date(start);
      while (current <= end) {
        onAddNote(formatDateKey(current), noteText);
        current.setDate(current.getDate() + 1);
      }
    }
    setNoteText('');
  };

  const getDisplayDates = () => {
    if (!startDate) return 'Select a date';
    if (!endDate) return formatDate(startDate);
    const s = startDate < endDate ? startDate : endDate;
    const e = startDate < endDate ? endDate : startDate;
    return `${formatDate(s)} - ${formatDate(e)}`;
  };

  const getNotesForRange = () => {
    if (!startDate) return [];
    if (!endDate) return notes[formatDateKey(startDate)] || [];

    const start = startDate < endDate ? startDate : endDate;
    const end = startDate < endDate ? endDate : startDate;
    const allNotes = [];
    const current = new Date(start);

    while (current <= end) {
      const dateKey = formatDateKey(current);
      if (notes[dateKey]) {
        allNotes.push(...notes[dateKey].map(n => ({ ...n, dateKey })));
      }
      current.setDate(current.getDate() + 1);
    }
    return allNotes;
  };

  const rangeNotes = getNotesForRange();

  return (
    <div className="bg-zinc-900/80 backdrop-blur-sm rounded-lg p-4 h-full flex flex-col">
      {/* Date range display */}
      <div className="mb-4">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
          Selected Period
        </h3>
        <p className="text-white font-medium text-sm">
          {getDisplayDates()}
        </p>
      </div>

      {/* Add note form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Add a note..."
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-sm text-white placeholder-zinc-500 resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
          rows={3}
        />
        <button
          type="submit"
          className="mt-2 w-full bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm"
        >
          Add Note
        </button>
      </form>

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
          Notes ({rangeNotes.length})
        </h3>
        {rangeNotes.length === 0 ? (
          <p className="text-zinc-600 text-sm italic">No notes for selected period</p>
        ) : (
          <div className="space-y-2">
            {rangeNotes.map((note) => (
              <div
                key={note.id}
                className="bg-zinc-800/50 border border-zinc-700/50 rounded-lg p-3 group"
              >
                <p className="text-zinc-300 text-sm">{note.text}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-zinc-600">{note.dateKey}</span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onDeleteNote(note.dateKey, note.id)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}