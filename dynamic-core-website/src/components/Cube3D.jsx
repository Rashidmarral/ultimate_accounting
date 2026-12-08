// Pure-CSS rotating 3D cube used as decoration.
export default function Cube3D({ size = 70, className = '', style }) {
  return (
    <div className={`cube-wrap ${className}`} style={{ '--s': `${size}px`, ...style }} aria-hidden="true">
      <div className="cube">
        {['f', 'b', 'r', 'l', 't', 'm'].map((k) => <i key={k} className={`face ${k}`} />)}
      </div>
    </div>
  );
}
