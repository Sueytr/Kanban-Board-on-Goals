import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { Goal, ColumnId } from '../types';
import { GoalCard } from './GoalCard';

interface ColumnProps {
  columnId: ColumnId;
  title: string;
  goals: Goal[];
  onEditGoal: (goal: Goal) => void;
  onDeleteGoal: (id: string) => void;
}

export const Column: React.FC<ColumnProps> = ({
  columnId,
  title,
  goals,
  onEditGoal,
  onDeleteGoal,
}) => {
  const { setNodeRef } = useDroppable({
    id: columnId,
  });

  const goalIds = goals.map((g) => g.id);

  return (
    <div className={`column-container ${columnId}`}>
      {/* Column Header */}
      <div className="column-header">
        <div className="column-title-wrapper">
          <div className="column-dot" />
          <h2 className="column-title">{title}</h2>
        </div>
        <span className="column-count">{goals.length}</span>
      </div>

      {/* Cards List (Droppable Target) */}
      <div ref={setNodeRef} className="column-cards-list">
        <SortableContext items={goalIds} strategy={verticalListSortingStrategy}>
          {goals.length > 0 ? (
            goals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onEdit={onEditGoal}
                onDelete={onDeleteGoal}
              />
            ))
          ) : (
            <div className="empty-state">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="empty-state-icon"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <h3 className="empty-state-title">No Goals</h3>
              <p className="empty-state-desc">Drag goals here or click Add Goal to create one.</p>
            </div>
          )}
        </SortableContext>
      </div>
    </div>
  );
};
