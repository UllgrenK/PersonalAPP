# Personal Dashboard

A modern, clean personal dashboard web app built with React and Tailwind CSS.

## Features

- **Weather Widget**: Real-time weather using wttr.in API (no API key required) with geolocation support
- **Todo List**: Fully functional task manager with localStorage persistence
  - Add, complete, and delete tasks
  - Filter tasks (All, Active, Completed)
  - Progress tracking
- **Daily Inspiration**: Motivational quotes that change once per day
- **Responsive Design**: Mobile-friendly layout with modern styling
- **No Backend Required**: Pure frontend with localStorage for data persistence

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## Technologies Used

- **React 18**: UI library
- **Vite**: Modern build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **wttr.in**: Weather data provider (no API key needed)
- **localStorage**: Client-side data persistence

## Features in Detail

### Weather Widget
- Automatically detects user location using browser geolocation
- Displays current temperature, weather conditions, and location
- Falls back to a default location if geolocation is denied
- Updates on component mount

### Todo List
- Create new tasks with a simple input form
- Mark tasks as complete/incomplete
- Delete tasks
- Filter tasks by status (All, Active, Completed)
- View completion progress
- All data persists in browser localStorage

### Daily Quote
- One new inspiring quote per day
- Same quote shown throughout the day
- Quotes persist in localStorage
- 10 built-in motivational quotes

## File Structure

```
├── src/
│   ├── components/
│   │   ├── Weather.jsx      # Weather widget component
│   │   ├── TodoList.jsx     # Todo list component
│   │   └── Quote.jsx        # Daily quote component
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles with Tailwind
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── package.json             # Project dependencies
```

## License

MIT
