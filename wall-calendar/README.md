# Wall Calendar

An interactive wall calendar React application with Tailwind CSS that replicates a physical desk calendar UI.

## Features

- **Physical Wall Calendar Design** - Realistic binder/spiral top design with mountain hero image
- **Date Range Selection** - Click to select start date, click again to select end date
- **Visual Date Highlighting** - Start date, end date, and all dates in between are highlighted
- **Notes Panel** - Add notes per date or date range, persisted to localStorage
- **Month Navigation** - Previous/Next month navigation buttons
- **Responsive Layout** - Side-by-side on desktop, stacked on mobile

## Project Structure

```
wall-calendar/
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Binder/spiral top design
│   │   ├── HeroSection.jsx   # Mountain hero image section
│   │   ├── CalendarGrid.jsx  # Interactive calendar grid
│   │   └── NotesPanel.jsx    # Notes side panel
│   ├── hooks/
│   │   └── useCalendar.js    # Calendar state & localStorage logic
│   ├── utils/
│   │   └── dateUtils.js       # Date helper functions
│   ├── App.jsx               # Main app component
│   ├── index.css             # Tailwind imports
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Tech Stack

- **ReactJS** - Functional components with hooks
- **Tailwind CSS v4** - Utility-first styling
- **Vite** - Build tool and dev server

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Select Dates** - Click on a date to set the start date, then click another date to set the end date
2. **Add Notes** - Enter text in the notes panel and click "Add Note" to save
3. **Navigate Months** - Use the left/right arrows to change months
4. **View Notes** - Notes are displayed for the selected date range

## Components

### Header
Renders the binder/spiral style top with navigation buttons and month/year display.

### HeroSection
Displays the mountain landscape hero image with gradient overlay.

### CalendarGrid
Renders the calendar grid with:
- Days of week header
- Clickable date cells
- Visual states for start/end/range dates

### NotesPanel
Side panel for managing notes:
- Displays selected date range
- Text input for adding notes
- List of existing notes with delete option

### useCalendar Hook
Central state management:
- Current month navigation
- Start/end date selection
- Notes CRUD operations
- localStorage persistence
