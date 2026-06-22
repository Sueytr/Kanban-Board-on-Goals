import { useState, useEffect } from 'react';
import type { Goal, Milestone, Priority, ColumnId } from './types';
import { Stats } from './components/Stats';
import { Filters } from './components/Filters';
import { Board } from './components/Board';
import { GoalModal } from './components/GoalModal';
import './App.css';

// Helper to generate dynamic dates relative to current date
const getRelativeDateString = (offsetDays: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
};

// Initial starter goals for a high-fidelity visual experience on first load
const STARTER_GOALS: Goal[] = [
  {
    id: 'starter-1',
    title: 'Learn React Three Fiber',
    description: 'Master 3D Web graphics by building a small interactive physics-based portfolio scene.',
    priority: 'high',
    dueDate: getRelativeDateString(2), // Due soon (2 days)
    columnId: 'in-progress',
    milestones: [
      { id: 'starter-m1', title: 'Complete Three.js fundamentals course', isCompleted: true },
      { id: 'starter-m2', title: 'Learn canvas elements and lights', isCompleted: true },
      { id: 'starter-m3', title: 'Implement custom physics layout', isCompleted: false },
      { id: 'starter-m4', title: 'Deploy portfolio demo to Vercel', isCompleted: false },
    ],
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: 'starter-2',
    title: 'Train for 10K Run',
    description: 'Work up endurance to run 10 kilometers without stopping under 55 minutes.',
    priority: 'medium',
    dueDate: getRelativeDateString(14), // Farther out
    columnId: 'planning',
    milestones: [
      { id: 'starter-m5', title: 'Purchase running shoes and socks', isCompleted: true },
      { id: 'starter-m6', title: 'Log 5K run under 28 minutes', isCompleted: false },
      { id: 'starter-m7', title: 'Complete a long 8K training run', isCompleted: false },
    ],
    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
  },
  {
    id: 'starter-3',
    title: 'Read 12 Non-Fiction Books',
    description: 'Read a book per month focusing on history, psychology, and personal growth.',
    priority: 'low',
    dueDate: getRelativeDateString(-5), // Overdue!
    columnId: 'planning',
    milestones: [
      { id: 'starter-m8', title: 'Select list of 12 target books', isCompleted: true },
      { id: 'starter-m9', title: 'Read "Atomic Habits" by James Clear', isCompleted: false },
    ],
    createdAt: Date.now() - 20 * 24 * 60 * 60 * 1000,
  },
  {
    id: 'starter-4',
    title: 'Launch SaaS Dashboard MVP',
    description: 'Finalize core modules and release the application to staging for alpha testing.',
    priority: 'high',
    dueDate: getRelativeDateString(-15), // Past due but achieved (so it won't warn)
    columnId: 'achieved',
    milestones: [
      { id: 'starter-m10', title: 'Draft mockups and flow diagram', isCompleted: true },
      { id: 'starter-m11', title: 'Develop front-end layout components', isCompleted: true },
      { id: 'starter-m12', title: 'Integrate central database and schema', isCompleted: true },
      { id: 'starter-m13', title: 'Host landing page for user signups', isCompleted: true },
    ],
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
  },
];

function App() {
  // Load goals from LocalStorage or use starter goals
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('goals_board_goals');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved goals, loading default starter goals', e);
      }
    }
    return STARTER_GOALS;
  });

  // Theme state (default dark, toggleable to light)
  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('goals_board_theme');
    if (saved) {
      return saved === 'light';
    }
    // Default to dark mode (isLightMode = false)
    return false;
  });

  // Search & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [columnFilter, setColumnFilter] = useState('all');

  // Modal open/edit state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  // Sync goals with localStorage on update
  useEffect(() => {
    localStorage.setItem('goals_board_goals', JSON.stringify(goals));
  }, [goals]);

  // Sync theme with DOM and localStorage
  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-theme');
      localStorage.setItem('goals_board_theme', 'light');
    } else {
      document.body.classList.remove('light-theme');
      localStorage.setItem('goals_board_theme', 'dark');
    }
  }, [isLightMode]);

  // Delete Goal Action
  const handleDeleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  // Open Modal to edit a Goal
  const handleEditGoalClick = (goal: Goal) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  // Open Modal to create a new Goal
  const handleAddGoalClick = () => {
    setEditingGoal(null);
    setIsModalOpen(true);
  };

  // Handle Save (Create or Update Goal) from Modal Form
  const handleSaveGoal = (goalData: {
    title: string;
    description: string;
    priority: Priority;
    dueDate: string;
    columnId: ColumnId;
    milestones: Milestone[];
  }) => {
    if (editingGoal) {
      // Update existing
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editingGoal.id ? { ...g, ...goalData } : g
        )
      );
    } else {
      // Create new
      const newGoal: Goal = {
        id: crypto.randomUUID(),
        ...goalData,
        createdAt: Date.now(),
      };
      setGoals((prev) => [...prev, newGoal]);
    }
  };

  // Filter goals list depending on filters
  const filteredGoals = goals.filter((goal) => {
    const matchesSearch = goal.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || goal.priority === priorityFilter;
    const matchesColumn = columnFilter === 'all' || goal.columnId === columnFilter;
    return matchesSearch && matchesPriority && matchesColumn;
  });

  return (
    <div className="app-container">
      {/* Header Bar */}
      <header className="app-header">
        <div className="brand-section">
          <div className="brand-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              style={{ width: '1.5rem', height: '1.5rem' }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <h1 className="app-title">GoalForge</h1>
        </div>

        <div className="header-actions">
          {/* Light/Dark mode toggler */}
          <button
            className="theme-toggle-btn"
            onClick={() => setIsLightMode(!isLightMode)}
            title={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label="Toggle theme"
          >
            {isLightMode ? (
              // Moon Icon for Dark Mode toggle
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                />
              </svg>
            ) : (
              // Sun Icon for Light Mode toggle
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2.25m0 13.5V21m8.966-8.966h-2.25M4.125 12h-2.25m15.356-6.874-1.591 1.59M5.005 18.995l-1.59-1.59m15.356 0 1.59 1.59M5.005 5.005 3.415 6.59M12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Stats Dashboard */}
      <Stats goals={goals} />

      {/* Control Filters (Search & Dropdowns) */}
      <Filters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        columnFilter={columnFilter}
        setColumnFilter={setColumnFilter}
        onAddGoalClick={handleAddGoalClick}
      />

      {/* Drag & Drop Kanban Board */}
      <Board
        goals={goals}
        setGoals={setGoals}
        filteredGoals={filteredGoals}
        onEditGoal={handleEditGoalClick}
        onDeleteGoal={handleDeleteGoal}
      />

      {/* Modal Dialog */}
      <GoalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveGoal}
        initialGoal={editingGoal}
      />
    </div>
  );
}

export default App;
