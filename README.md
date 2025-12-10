# Task List Management Website

## Project Description

This web application is a creative solution that reconciles two conflicting sets of design requirements:

### Set 1: Minimalist Design
- Clean, simple interface with light color scheme
- Minimal text and few interactive elements
- Focus on simplicity and ease of use
- Mobile responsive and fast loading

### Set 2: Engaging Design
- Visually rich with dark, vibrant color scheme
- Interactive animations and various controls
- Gamification elements (points, streaks, achievements)
- Fun and addictive user experience

## Solution Approach

The application features a **dynamic theme toggle** that allows users to switch between "Minimalist Mode" and "Engaging Mode" seamlessly. This approach:

1. **Satisfies both requirement sets** by providing both design experiences
2. **Maintains functionality** - all features work in both modes
3. **Creates a delightful experience** with smooth transitions between modes
4. **Demonstrates creative problem-solving** by reconciling conflicting requirements

## Features

### Core Functionality
- ✅ Create, read, update, and delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Set task priorities (low, medium, high)
- ✅ Add task descriptions
- ✅ Filter tasks (all, active, completed)

### Minimalist Mode
- Light gradient background
- Simple, clean UI with minimal elements
- Compact task form (just title input)
- Subtle shadows and borders
- Minimal color palette

### Engaging Mode
- Dark, vibrant gradient background with animated effects
- Gamification system:
  - **Points**: Earn 10 points per completed task
  - **Streaks**: Track daily completion streaks
  - **Achievements**: Unlock achievements for milestones
- Rich animations and transitions
- Expanded task form with priority selection
- Visual feedback and interactive elements
- Stats panel showing progress

## Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations and transitions
- **Axios** - HTTP client for API calls

### Backend
- **Express.js** - Web server framework
- **Node.js** - Runtime environment
- **CORS** - Cross-origin resource sharing
- **UUID** - Unique ID generation

## Project Structure

```
OEL 2/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   └── StatsPanel.jsx
│   │   ├── services/      # API service layer
│   │   │   └── api.js
│   │   ├── App.jsx        # Main app component
│   │   ├── App.css
│   │   ├── main.jsx       # Entry point
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                # Express backend
│   └── index.js          # API server
├── package.json          # Root package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Run the application:**

   **Option 1: Run both server and client together**
   ```bash
   npm run dev
   ```

   **Option 2: Run separately**
   
   Terminal 1 (Backend):
   ```bash
   npm run server
   ```

   Terminal 2 (Frontend):
   ```bash
   npm run client
   ```

4. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Stats
- `GET /api/stats` - Get user statistics
- `POST /api/stats/reset` - Reset statistics (for testing)

## Design Rationale

### How We Reconciled Conflicting Requirements

1. **Theme Toggle System**
   - Users can switch between modes at any time
   - Smooth CSS transitions maintain visual continuity
   - Both modes share the same data and functionality

2. **Conditional Rendering**
   - Minimalist mode: Shows only essential UI elements
   - Engaging mode: Reveals gamification features and rich animations
   - Same components adapt based on theme

3. **Progressive Enhancement**
   - Core functionality works in both modes
   - Engaging mode adds layers of interactivity
   - No feature loss when switching modes

4. **Visual Design**
   - Minimalist: Light colors, subtle shadows, clean lines
   - Engaging: Dark gradients, vibrant colors, animated backgrounds
   - Both maintain excellent readability and usability

## Key Design Decisions

1. **Single Application, Dual Experiences**
   - Rather than creating two separate apps, we created one app with two modes
   - This demonstrates creative problem-solving

2. **Gamification in Engaging Mode Only**
   - Points, streaks, and achievements are hidden in minimalist mode
   - This respects the "minimal elements" requirement

3. **Responsive Design**
   - Both modes are fully responsive
   - Mobile-first approach ensures fast loading

4. **Smooth Transitions**
   - All theme changes use CSS transitions
   - Creates a polished, professional feel

## Future Enhancements

- Database integration (currently using in-memory storage)
- User authentication
- Task categories and tags
- Due dates and reminders
- Task sharing and collaboration
- Export/import functionality
- Dark mode variations within each theme

## Author

CS343 Web Engineering - Fall 2025
Lab 12: Open Ended Lab

## License

This project is created for educational purposes.

