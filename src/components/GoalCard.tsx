import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Goal } from '../types';

interface GoalCardProps {
  goal: Goal;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  isOverlay?: boolean;
}

export const GoalCard: React.FC<GoalCardProps> = ({
  goal,
  onEdit,
  onDelete,
  isOverlay = false,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: goal.id });

  // Custom style for positioning/dragging with dnd-kit
  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition || undefined,
  };

  // Helper to determine due date badge color
  const getDueDateStatus = (dateStr: string, columnId: string) => {
    if (!dateStr || columnId === 'achieved') return 'normal';

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Parse date in local time zone to avoid UTC offset issues
    const [year, month, day] = dateStr.split('-').map(Number);
    const due = new Date(year, month - 1, day);
    due.setHours(0, 0, 0, 0);

    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'overdue';
    if (diffDays <= 2) return 'due-soon';
    return 'normal';
  };

  const formatDueDate = (dateStr: string) => {
    if (!dateStr) return 'No due date';
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const totalMilestones = goal.milestones ? goal.milestones.length : 0;
  const completedMilestones = goal.milestones
    ? goal.milestones.filter((m) => m.isCompleted).length
    : 0;
  const completionPercentage =
    totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

  const dueDateStatus = getDueDateStatus(goal.dueDate, goal.columnId);
  const isCardOverdue = dueDateStatus === 'overdue';
  const isCardDueSoon = dueDateStatus === 'due-soon';

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(goal);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete the goal "${goal.title}"?`)) {
      onDelete(goal.id);
    }
  };

  // Combine css classes depending on drag status
  const cardClassName = `goal-card ${isDragging ? 'is-dragging' : ''} ${
    isOverlay ? 'goal-card-overlay' : ''
  }`;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cardClassName}
      {...attributes}
      {...listeners}
    >
      {/* Edit & Delete hover actions */}
      <div className="goal-card-actions">
        <button
          className="card-action-btn"
          onClick={handleEditClick}
          title="Edit goal"
          aria-label="Edit goal"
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
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.83 20.82a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
            />
          </svg>
        </button>
        <button
          className="card-action-btn delete"
          onClick={handleDeleteClick}
          title="Delete goal"
          aria-label="Delete goal"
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

      {/* Goal Header (Priority badge + column label on overlay) */}
      <div className="goal-card-header">
        <span className={`badge priority-${goal.priority}`}>
          {goal.priority}
        </span>
        {isOverlay && (
          <span className={`badge status-${goal.columnId}`}>
            {goal.columnId.replace('-', ' ')}
          </span>
        )}
      </div>

      {/* Title & description */}
      <h3 className="goal-card-title">{goal.title}</h3>
      {goal.description && <p className="goal-card-desc">{goal.description}</p>}

      {/* Milestones count and progress bar */}
      <div className="card-progress-wrapper">
        <div className="card-progress-header">
          <span className="progress-label">
            {totalMilestones > 0
              ? `${completedMilestones}/${totalMilestones} Milestones`
              : 'No milestones'}
          </span>
          <span className="progress-percentage">{completionPercentage}%</span>
        </div>
        <div className="progress-track">
          <div
            className={`progress-bar ${goal.columnId === 'achieved' ? 'achieved' : ''}`}
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Due date row */}
      {goal.dueDate && (
        <div className="card-details-row">
          <div
            className={`card-due-date ${isCardOverdue ? 'overdue' : ''} ${
              isCardDueSoon ? 'due-soon' : ''
            }`}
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
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
            <span>
              {isCardOverdue ? 'Overdue: ' : isCardDueSoon ? 'Due Soon: ' : ''}
              {formatDueDate(goal.dueDate)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
