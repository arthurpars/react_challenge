export default function PointList({ points }) {
  if (points.length === 0) {
    return (
      <p className="point-list-empty" data-testid="point-list-empty">
        No points yet. Click the canvas to start drawing!
      </p>
    )
  }

  return (
    <ol className="point-list" data-testid="point-list">
      {points.map((point, index) => (
        <li key={point.id} className="point-list-item" data-testid={`point-item-${index}`}>
          <span
            className="point-color-dot"
            style={{ backgroundColor: point.color }}
            aria-hidden="true"
          />
          <span className="point-label">{point.label}</span>
          <span className="point-coords">
            ({point.x}, {point.y})
          </span>
        </li>
      ))}
    </ol>
  )
}
