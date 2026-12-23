import { Star } from 'lucide-react'

export function Stars({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="flex items-center gap-1.5 text-sm text-muted">
      <div className="flex text-gold" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={14}
            fill={index < Math.round(rating) ? 'currentColor' : 'none'}
          />
        ))}
      </div>
      <span>
        {rating.toFixed(1)}
        {typeof count === 'number' ? ` (${count})` : ''}
      </span>
    </div>
  )
}
