# Quick Setup Guide

## Installation

1. **Navigate to project directory:**
   ```bash
   cd "OEL 2"
   ```

2. **Install all dependencies:**
   ```bash
   npm run install-all
   ```
   
   Or manually:
   ```bash
   npm install
   cd client
   npm install
   cd ..
   ```

## Running the Application

### Option 1: Run Both Server and Client Together (Recommended)
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:3001
- Frontend dev server on http://localhost:5173

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## Access the Application

Open your browser and navigate to:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001/api/tasks

## Features to Try

1. **Theme Toggle:** Click the theme toggle button in the header to switch between Minimalist and Engaging modes
2. **Create Tasks:** Add new tasks using the task form
3. **Complete Tasks:** Check off tasks to mark them as complete
4. **Gamification (Engaging Mode):** 
   - Complete tasks to earn points
   - Build streaks by completing tasks daily
   - Unlock achievements for milestones
5. **Filter Tasks:** Use filter buttons to view all, active, or completed tasks
6. **Edit Tasks:** Click on a task in Engaging Mode to edit it
7. **Delete Tasks:** Use the delete button to remove tasks

## Troubleshooting

### Port Already in Use
If port 3001 or 5173 is already in use:
- Backend: Change PORT in `server/index.js` or set `PORT` environment variable
- Frontend: Change port in `client/vite.config.js`

### Dependencies Not Installing
- Make sure you have Node.js v14 or higher installed
- Try deleting `node_modules` folders and `package-lock.json` files, then reinstall

### API Connection Issues
- Ensure the backend server is running before accessing the frontend
- Check that CORS is properly configured (already set up in the code)

## Building for Production

To create a production build:
```bash
npm run build
```

The built files will be in `client/dist/`

