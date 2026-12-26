import Editor from './features/editor/components/Editor.jsx';
import Canvas from './features/canvas/components/Canvas.jsx';

const sampleShapes = [
  {
    id: 'circle',
    x: 24,
    y: 24,
    svg: (
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        role="img"
        aria-label="Blue circle"
      >
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="#dbeafe"
          stroke="#2563eb"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: 'triangle',
    x: 168,
    y: 24,
    svg: (
      <svg
        width="140"
        height="120"
        viewBox="0 0 140 120"
        role="img"
        aria-label="Green triangle"
      >
        <polygon
          points="70,10 130,110 10,110"
          fill="#dcfce7"
          stroke="#16a34a"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: 'rectangle',
    x: 24,
    y: 180,
    svg: (
      <svg
        width="180"
        height="110"
        viewBox="0 0 180 110"
        role="img"
        aria-label="Orange rectangle"
      >
        <rect
          x="10"
          y="10"
          width="160"
          height="90"
          fill="#ffedd5"
          stroke="#ea580c"
          strokeWidth="2"
        />
      </svg>
    ),
  },
];

function App() {
  return (
    <main className="grid h-dvh grid-cols-[minmax(0,45fr)_minmax(0,55fr)] gap-4 p-4">
      <section
        className="min-h-0 min-w-0 overflow-hidden border border-[#ccc] [&>div]:h-full"
        aria-label="Editor"
      >
        <Editor />
      </section>
      <section className="min-h-0 min-w-0 overflow-hidden" aria-label="Canvas">
        <Canvas width="100%" height="100%" shapes={sampleShapes} />
      </section>
    </main>
  );
}

export default App;
