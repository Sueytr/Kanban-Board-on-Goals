import React, { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import type { DragStartEvent, DragEndEvent, DragOverEvent } from '@dnd-kit/core';
import { sortableKeyboardCoordinates, arrayMove } from '@dnd-kit/sortable';
import type { Goal, ColumnId } from '../types';
import { Column } from './Column';
import { GoalCard } from './GoalCard';

interface BoardProps {
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  filteredGoals: Goal[];
  onEditGoal: (goal: Goal) => void;
  onDeleteGoal: (id: string) => void;
}

const COLUMNS: { id: ColumnId; title: string }[] = [
  { id: 'planning', title: 'Planning' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'achieved', title: 'Achieved' },
];

export const Board: React.FC<BoardProps> = ({
  goals,
  setGoals,
  filteredGoals,
  onEditGoal,
  onDeleteGoal,
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Configure sensors for drag activation
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Requires 5px drag movement to start, allowing simple clicks to pass through
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const activeGoal = goals.find((g) => g.id === activeId);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeGoal = goals.find((g) => g.id === activeId);
    if (!activeGoal) return;

    // Check if we dragged over a column directly
    const isOverColumn = ['planning', 'in-progress', 'review', 'achieved'].includes(
      overId as string
    );

    if (isOverColumn) {
      const overCol = overId as ColumnId;
      if (activeGoal.columnId !== overCol) {
        setGoals((prevGoals) =>
          prevGoals.map((g) =>
            g.id === activeId ? { ...g, columnId: overCol } : g
          )
        );
      }
    } else {
      // Over another card
      const overGoal = goals.find((g) => g.id === overId);
      if (!overGoal) return;

      if (activeGoal.columnId !== overGoal.columnId) {
        setGoals((prevGoals) => {
          const activeIndex = prevGoals.findIndex((g) => g.id === activeId);
          const overIndex = prevGoals.findIndex((g) => g.id === overId);

          const updated = [...prevGoals];
          // Change column status
          updated[activeIndex] = {
            ...updated[activeIndex],
            columnId: overGoal.columnId,
          };
          // Reorder list
          return arrayMove(updated, activeIndex, overIndex);
        });
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) {
      setActiveId(null);
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    const activeGoal = goals.find((g) => g.id === activeId);
    const overGoal = goals.find((g) => g.id === overId);

    // Final reorder inside the same column
    if (activeGoal && overGoal && activeGoal.columnId === overGoal.columnId) {
      setGoals((prevGoals) => {
        const activeIndex = prevGoals.findIndex((g) => g.id === activeId);
        const overIndex = prevGoals.findIndex((g) => g.id === overId);
        return arrayMove(prevGoals, activeIndex, overIndex);
      });
    }

    setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="board-container">
        {COLUMNS.map((column) => {
          // Render cards that are in this column AND match filters
          const columnGoals = filteredGoals.filter((g) => g.columnId === column.id);
          return (
            <Column
              key={column.id}
              columnId={column.id}
              title={column.title}
              goals={columnGoals}
              onEditGoal={onEditGoal}
              onDeleteGoal={onDeleteGoal}
            />
          );
        })}
      </div>

      {/* Floating Drag Overlay */}
      <DragOverlay
        dropAnimation={{
          sideEffects: defaultDropAnimationSideEffects({
            styles: {
              active: {
                opacity: '0.5',
              },
            },
          }),
        }}
      >
        {activeGoal ? (
          <GoalCard
            goal={activeGoal}
            onEdit={() => {}}
            onDelete={() => {}}
            isOverlay
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
