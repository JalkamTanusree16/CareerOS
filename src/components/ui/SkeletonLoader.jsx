import React from 'react';

export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const items = Array.from({ length: count });

  if (type === 'card') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {items.map((_, i) => (
          <div key={i} className="card p-6 flex flex-col gap-4 animate-pulse">
            <div className="h-6 w-1/3 bg-card-hover rounded"></div>
            <div className="h-4 w-3/4 bg-card-hover rounded"></div>
            <div className="h-4 w-1/2 bg-card-hover rounded"></div>
            <div className="h-10 w-full bg-card-hover rounded mt-2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'kpi') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {items.map((_, i) => (
          <div key={i} className="card p-6 flex items-center justify-between animate-pulse">
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-4 w-1/2 bg-card-hover rounded"></div>
              <div className="h-8 w-1/3 bg-card-hover rounded"></div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-card-hover"></div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="flex flex-col gap-3 w-full">
        {items.map((_, i) => (
          <div key={i} className="card p-4 flex items-center gap-4 animate-pulse">
            <div className="h-10 w-10 rounded-lg bg-card-hover"></div>
            <div className="flex-1 flex flex-col gap-2">
              <div className="h-4 w-1/3 bg-card-hover rounded"></div>
              <div className="h-3 w-1/2 bg-card-hover rounded"></div>
            </div>
            <div className="h-8 w-20 bg-card-hover rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
