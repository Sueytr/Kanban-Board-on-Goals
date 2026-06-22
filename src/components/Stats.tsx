import React from 'react';
import type { Goal } from '../types';

interface StatsProps {
  goals: Goal[];
}

export const Stats: React.FC<StatsProps> = ({ goals }) => {
  const total = goals.length;
  const inProgress = goals.filter((g) => g.columnId === 'in-progress').length;
  const achieved = goals.filter((g) => g.columnId === 'achieved').length;
  const completionRate = total > 0 ? Math.round((achieved / total) * 100) : 0;

  // SVG parameters for circular progress
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionRate / 100) * circumference;

  return (
    <div className="stats-container">
      {/* Total Goals */}
      <div className="stat-card">
        <div className="stat-info">
          <span className="stat-label">Total Goals</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            style={{ width: '1.5rem', height: '1.5rem' }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 2.24c0-.079-.012-.156-.035-.23a4.962 4.962 0 0 1-.758-1.748L8.3 4.67a2.25 2.25 0 0 0-1.638 2.166v11.414c0 1.135.845 2.098 1.976 2.192.176.015.352.027.528.036M6 18H4.5A2.25 2.25 0 0 1 2.25 15.75v-9.75A2.25 2.25 0 0 1 4.5 3.75H6m3 0V6a2.25 2.25 0 0 0 2.25 2.25h1.5A2.25 2.25 0 0 0 15 6V3.75"
            />
          </svg>
        </div>
      </div>

      {/* In Progress */}
      <div className="stat-card">
        <div className="stat-info">
          <span className="stat-label">In Progress</span>
          <span className="stat-value">{inProgress}</span>
        </div>
        <div className="stat-icon" style={{ color: 'var(--color-progress)' }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            style={{ width: '1.5rem', height: '1.5rem' }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </div>
      </div>

      {/* Achieved Goals */}
      <div className="stat-card">
        <div className="stat-info">
          <span className="stat-label">Achieved</span>
          <span className="stat-value">{achieved}</span>
        </div>
        <div className="stat-icon" style={{ color: 'var(--color-achieved)' }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            style={{ width: '1.5rem', height: '1.5rem' }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
            />
          </svg>
        </div>
      </div>

      {/* Completion Rate */}
      <div className="stat-card">
        <div className="stat-info">
          <span className="stat-label">Completion Rate</span>
          <span className="stat-value">{completionRate}%</span>
        </div>
        <div className="stat-progress-ring">
          <svg width="60" height="60" style={{ transform: 'rotate(-90deg)' }}>
            {/* Background ring */}
            <circle
              cx="30"
              cy="30"
              r={radius}
              fill="transparent"
              stroke="var(--border-color)"
              strokeWidth="4"
            />
            {/* Foreground progress ring */}
            <circle
              cx="30"
              cy="30"
              r={radius}
              fill="transparent"
              stroke="var(--primary)"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset var(--transition-normal)' }}
            />
          </svg>
          <span className="stat-progress-text">{completionRate}%</span>
        </div>
      </div>
    </div>
  );
};
