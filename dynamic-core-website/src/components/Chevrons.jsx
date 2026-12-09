// The double-chevron arrow that sits next to every Karam-style heading.
export default function Chevrons({ size = 44 }) {
  return (
    <svg className="chevrons" width={size} height={size * 0.62} viewBox="0 0 70 44" aria-hidden="true">
      <defs>
        <linearGradient id="chev-g" x1="0" x2="1">
          <stop offset="0" stopColor="#a7834c" stopOpacity=".35" />
          <stop offset="1" stopColor="#d9b062" stopOpacity=".95" />
        </linearGradient>
      </defs>
      <path d="M2 2 22 22 2 42h14l20-20L16 2Z" fill="url(#chev-g)" />
      <path d="M34 2 54 22 34 42h14l20-20L48 2Z" fill="#c61a28" />
    </svg>
  );
}
