const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage (in production, use a database)
let tasks = [];
let userStats = {
  totalPoints: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: null,
  achievements: []
};

// Helper function to check if date is today
const isToday = (date) => {
  if (!date) return false;
  const today = new Date();
  const checkDate = new Date(date);
  return today.toDateString() === checkDate.toDateString();
};

// Helper function to check streak
const updateStreak = () => {
  const today = new Date();
  const lastDate = userStats.lastCompletedDate ? new Date(userStats.lastCompletedDate) : null;
  
  if (!lastDate) {
    userStats.currentStreak = 1;
  } else {
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (isToday(lastDate)) {
      // Already completed today, no change
    } else if (lastDate.toDateString() === yesterday.toDateString()) {
      // Completed yesterday, continue streak
      userStats.currentStreak += 1;
    } else {
      // Streak broken
      userStats.currentStreak = 1;
    }
  }
  
  if (userStats.currentStreak > userStats.longestStreak) {
    userStats.longestStreak = userStats.currentStreak;
  }
  
  userStats.lastCompletedDate = today.toISOString();
};

// Routes

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Get user stats
app.get('/api/stats', (req, res) => {
  res.json(userStats);
});

// Create a new task
app.post('/api/tasks', (req, res) => {
  const { title, description, priority } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required' });
  }
  
  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    description: description || '',
    priority: priority || 'medium',
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update a task
app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, priority, completed } = req.body;
  
  const taskIndex = tasks.findIndex(t => t.id === id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  const task = tasks[taskIndex];
  
  // Update task properties
  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description;
  if (priority !== undefined) task.priority = priority;
  
  // Handle completion
  if (completed !== undefined && completed !== task.completed) {
    task.completed = completed;
    if (completed) {
      task.completedAt = new Date().toISOString();
      userStats.totalPoints += 10; // Award points
      updateStreak();
      
      // Check for achievements
      const completedTasks = tasks.filter(t => t.completed).length;
      if (completedTasks === 1 && !userStats.achievements.includes('first_task')) {
        userStats.achievements.push('first_task');
      }
      if (completedTasks === 10 && !userStats.achievements.includes('ten_tasks')) {
        userStats.achievements.push('ten_tasks');
      }
      if (userStats.currentStreak === 7 && !userStats.achievements.includes('week_streak')) {
        userStats.achievements.push('week_streak');
      }
    } else {
      task.completedAt = null;
    }
  }
  
  tasks[taskIndex] = task;
  res.json(task);
});

// Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const taskIndex = tasks.findIndex(t => t.id === id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

// Reset stats (for testing)
app.post('/api/stats/reset', (req, res) => {
  userStats = {
    totalPoints: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastCompletedDate: null,
    achievements: []
  };
  res.json(userStats);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

