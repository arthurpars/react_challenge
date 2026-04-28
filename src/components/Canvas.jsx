import { useRef } from 'react'

export default function Canvas({ points, onCanvasClick }) {
  const svgRef = useRef(null)

  function handleClick(e) {
    const rect = svgRef.current.getBoundingClientRect()
    const x = Math.round(e.clientX - rect.left)
    const y = Math.round(e.clientY - rect.top)
    onCanvasClick({ x, y, id: Date.now() })
  }

  return (
    <div className="canvas-wrapper">
      <svg
        ref={svgRef}
        className="canvas"
        onClick={handleClick}
        role="img"
        aria-label="Drawing canvas — click to add points"
        data-testid="drawing-canvas"
      >
        {points.map((point, index) => (
          <g key={point.id} data-testid={`point-${index}`}>
            <circle
              cx={point.x}
              cy={point.y}
              r={14}
              fill={point.color}
              stroke="#fff"
              strokeWidth={2}
              opacity={0.9}
            />
            <text
              x={point.x}
              y={point.y + 5}
              textAnchor="middle"
              fontSize={10}
              fontWeight="bold"
              fill="#fff"
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {index + 1}
            </text>
          </g>
        ))}

        {points.length === 0 && (
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="canvas-hint"
            data-testid="canvas-hint"
          >
            Click anywhere to add a point
          </text>
        )}
      </svg>
    </div>
  )
}
