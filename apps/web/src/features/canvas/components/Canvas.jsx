/**
 * Positions SVG React elements at pixel coordinates from the top-left corner.
 * Each shape is { id, svg: <svg>...</svg>, x, y } with a unique, stable id.
 * @param {{ width?: number | string, height?: number | string, shapes?: { id: string, svg: import('react').ReactNode, x: number, y: number }[] }} props
 */
export default function Canvas({ width = 800, height = 600, shapes = [] }) {
  return (
    <div
      role="region"
      aria-label="Geometry canvas"
      style={{
        position: 'relative',
        width,
        height,
        boxSizing: 'border-box',
        overflow: 'hidden',
        border: '1px solid #ccc',
        backgroundColor: '#fff',
      }}
    >
      {shapes.map(({ id, svg, x, y }) => (
        <div
          key={id}
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: 'max-content',
            lineHeight: 0,
          }}
        >
          {svg}
        </div>
      ))}
    </div>
  );
}
