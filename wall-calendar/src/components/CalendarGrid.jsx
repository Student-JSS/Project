import { getDaysInMonth, getFirstDayOfMonth, getShortMonthName } from '../utils/dateUtils';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarGrid({
  currentDate,
  startDate,
  endDate,
  onDateClick,
  isDateInRange,
  isStartDate,
  isEndDate,
  notes,
  formatDateKey,
}) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfMonth = getFirstDayOfMonth(year, month);

  const getDateClass = (day) => {
    const date = new Date(year, month, day);
    const isStart = isStartDate(date);
    const isEnd = isEndDate(date);
    const inRange = isDateInRange(date);

    if (isStart || isEnd) {
      return 'bg-amber-500 text-zinc-900 font-bold';
    }
    if (inRange) {
      return 'bg-amber-100 text-zinc-700';
    }
    return 'hover:bg-zinc-700 text-zinc-300';
  };

  const renderDays = () => {
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(
        <div key={`empty-${i}`} className="w-10 h-10" />
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateKey = formatDateKey(date);
      const hasNotes = notes[dateKey] && notes[dateKey].length > 0;

      days.push(
        <button
          key={day}
          onClick={() => onDateClick(date)}
          className={`
            w-10 h-10 rounded-full text-sm font-medium
            transition-all duration-200 ease-out
            flex flex-col items-center justify-center
            ${getDateClass(day)}
            hover:scale-110 hover:shadow-lg
            active:scale-95
          `}
        >
          <span>{day}</span>
          {hasNotes && (
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-0.5" />
          )}
        </button>
      );
    }

    return days;
  };

  return (
    <div className="bg-zinc-800/50 rounded-lg p-4 backdrop-blur-sm">
      {/* Month title */}
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-white tracking-wide">
          {getShortMonthName(month)} {year}
        </h2>
      </div>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map(day => (
          <div
            key={day}
            className="w-10 h-8 flex items-center justify-center text-xs font-semibold text-zinc-500 uppercase tracking-wider"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-1">
        {renderDays()}
      </div>
    </div>
  );
}