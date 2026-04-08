import { useCalendar } from './hooks/useCalendar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CalendarGrid from './components/CalendarGrid';
import NotesPanel from './components/NotesPanel';

export default function App() {
  const {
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
  } = useCalendar();

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      {/* Calendar container */}
      <div className="w-full max-w-4xl bg-zinc-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header with binder rings */}
        <Header>
          {/* Month navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={goToPreviousMonth}
              className="p-2 hover:bg-zinc-700/50 rounded-lg transition-colors text-zinc-400 hover:text-white"
              aria-label="Previous month"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <h1 className="text-3xl font-bold text-white tracking-wide">
              {monthName}
            </h1>

            <button
              onClick={goToNextMonth}
              className="p-2 hover:bg-zinc-700/50 rounded-lg transition-colors text-zinc-400 hover:text-white"
              aria-label="Next month"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Selection mode indicator */}
          <div className="mt-2 text-center">
            <span className="inline-block px-3 py-1 bg-zinc-700/50 rounded-full text-xs text-zinc-400">
              {selectionMode === 'start' ? 'Click to select start date' : 'Click to select end date'}
            </span>
          </div>
        </Header>

        {/* Hero section with mountain image */}
        <HeroSection />

        {/* Main content area */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar grid - takes 2 columns on desktop */}
            <div className="lg:col-span-2">
              <CalendarGrid
                currentDate={currentDate}
                startDate={startDate}
                endDate={endDate}
                onDateClick={handleDateClick}
                isDateInRange={isDateInRange}
                isStartDate={isStartDate}
                isEndDate={isEndDate}
                notes={notes}
                formatDateKey={formatDateKey}
              />
            </div>

            {/* Notes panel - takes 1 column on desktop */}
            <div className="lg:col-span-1">
              <NotesPanel
                startDate={startDate}
                endDate={endDate}
                notes={notes}
                onAddNote={addNote}
                onDeleteNote={deleteNote}
                onUpdateNote={updateNote}
                formatDateKey={formatDateKey}
              />
            </div>
          </div>
        </div>

        {/* Footer with decorative dots */}
        <div className="flex justify-center gap-2 py-4 bg-zinc-900/50">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-zinc-700"
            />
          ))}
        </div>
      </div>
    </div>
  );
}