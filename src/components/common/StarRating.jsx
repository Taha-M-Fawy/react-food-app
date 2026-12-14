import React from 'react'

export default function StarRating({ rating = 0, max = 5, className = '' }) {
  const numericRating = Math.max(0, Math.min(max, Math.round(Number(rating) || 0)))

  return (
    <span className={className} aria-label={`Rated ${numericRating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, index) => (
        <span key={index}>
          <i
            className={index < numericRating ? 'fa fa-star' : 'far fa-star'}
            aria-hidden="true"
          />
        </span>
      ))}
    </span>
  )
}
