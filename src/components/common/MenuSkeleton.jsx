import React from 'react'

export default function MenuSkeleton({ count = 6 }) {
  return (
    <div className="content grid2" aria-busy="true" aria-label="Loading menu items">
      {Array.from({ length: count }, (_, index) => (
        <div className="box skeleton-card" key={index}>
          <div className="skeleton-row">
            <div className="skeleton-pill shimmer" />
            <div className="skeleton-circle shimmer" />
          </div>
          <div className="skeleton-image shimmer" />
          <div className="skeleton-line short shimmer" />
          <div className="skeleton-line shimmer" />
          <div className="skeleton-row">
            <div className="skeleton-line price shimmer" />
            <div className="skeleton-btn shimmer" />
          </div>
        </div>
      ))}
    </div>
  )
}
