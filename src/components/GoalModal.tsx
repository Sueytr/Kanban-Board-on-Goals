import React, { useState, useEffect } from 'react';
import type { Goal, Milestone, Priority, ColumnId } from '../types';

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goalData: {
    title: string;
    description: string;
    priority: Priority;
    dueDate: string;
    columnId: ColumnId;
    milestones: Milestone[];
  }) => void;
  initialGoal?: Goal | null;
}

export const GoalModal: React.FC<GoalModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialGoal,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [columnId, setColumnId] = useState<ColumnId>('planning');
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');

  // Sync state when opening modal with edit data
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (initialGoal) {
      setTitle(initialGoal.title);
      setDescription(initialGoal.description);
      setPriority(initialGoal.priority);
      setDueDate(initialGoal.dueDate);
      setColumnId(initialGoal.columnId);
      setMilestones(initialGoal.milestones || []);
    } else {
      // Defaults for creation
      setTitle('');
      setDescription('');
      setPriority('medium');
      // Set default due date to today
      const today = new Date().toISOString().split('T')[0];
      setDueDate(today);
      setColumnId('planning');
      setMilestones([]);
    }
  }, [initialGoal, isOpen]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Handle closing modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestoneTitle.trim()) return;

    const newMilestone: Milestone = {
      id: crypto.randomUUID(),
      title: newMilestoneTitle.trim(),
      isCompleted: false,
    };

    setMilestones((prev) => [...prev, newMilestone]);
    setNewMilestoneTitle('');
  };

  const handleToggleMilestone = (id: string) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isCompleted: !m.isCompleted } : m))
    );
  };

  const handleRemoveMilestone = (id: string) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
      columnId,
      milestones,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h2 className="modal-title">{initialGoal ? 'Edit Goal' : 'Create New Goal'}</h2>
          <button className="btn-close" onClick={onClose} aria-label="Close modal">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="modal-body">
          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="goal-title">
              Goal Title <span style={{ color: 'var(--priority-high)' }}>*</span>
            </label>
            <input
              id="goal-title"
              type="text"
              className="form-input"
              placeholder="e.g. Learn React Three Fiber"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="goal-description">
              Description
            </label>
            <textarea
              id="goal-description"
              className="form-input"
              placeholder="Detail your goals, resources needed, or why this matters..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Priority & Due Date */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="goal-priority">
                Priority Level
              </label>
              <select
                id="goal-priority"
                className="form-input"
                style={{ width: '100%' }}
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="goal-due-date">
                Due Date
              </label>
              <input
                id="goal-due-date"
                type="date"
                className="form-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          {/* Column/Status Selection */}
          <div className="form-group">
            <label className="form-label" htmlFor="goal-column">
              Status (Column)
            </label>
            <select
              id="goal-column"
              className="form-input"
              value={columnId}
              onChange={(e) => setColumnId(e.target.value as ColumnId)}
            >
              <option value="planning">Planning</option>
              <option value="in-progress">In Progress</option>
              <option value="review">Review</option>
              <option value="achieved">Achieved</option>
            </select>
          </div>

          {/* Milestones Section */}
          <div className="milestones-section">
            <div className="milestones-title">
              <span>Goal Milestones</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {milestones.length} {milestones.length === 1 ? 'milestone' : 'milestones'}
              </span>
            </div>

            {/* List of current Milestones */}
            {milestones.length > 0 ? (
              <div className="milestones-list">
                {milestones.map((milestone) => (
                  <div
                    key={milestone.id}
                    className={`milestone-item ${milestone.isCompleted ? 'completed' : ''}`}
                  >
                    <label className="milestone-checkbox-wrapper">
                      <input
                        type="checkbox"
                        checked={milestone.isCompleted}
                        onChange={() => handleToggleMilestone(milestone.id)}
                      />
                      <span className="milestone-title-text">{milestone.title}</span>
                    </label>
                    <button
                      type="button"
                      className="btn-remove-milestone"
                      onClick={() => handleRemoveMilestone(milestone.id)}
                      aria-label="Delete milestone"
                    >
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
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  padding: '1rem',
                  border: '1px dashed var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                No milestones added yet. Add some to track progress!
              </div>
            )}

            {/* Inline Add Milestone */}
            <div className="add-milestone-form">
              <input
                type="text"
                className="add-milestone-input"
                placeholder="Add a milestone (e.g. Set up repository)"
                value={newMilestoneTitle}
                onChange={(e) => setNewMilestoneTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddMilestone(e);
                  }
                }}
              />
              <button
                type="button"
                className="btn-add-milestone"
                onClick={handleAddMilestone}
              >
                Add
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {initialGoal ? 'Save Changes' : 'Create Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
