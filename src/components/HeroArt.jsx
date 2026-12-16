export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Stack of document sheets resolving into connected points"
      style={{ width: "100%", height: "100%" }}
    >
      <g stroke="#f3efe8" strokeOpacity=".55" fill="#f3efe8" fillOpacity=".07">
        <polygon points="70,250 200,300 330,250 200,200" />
        <polygon points="70,215 200,265 330,215 200,165" />
        <polygon points="70,180 200,230 330,180 200,130" fillOpacity=".14" />
      </g>
      <g stroke="#e0a030" strokeWidth="1.4">
        <line x1="200" y1="130" x2="150" y2="70" />
        <line x1="200" y1="130" x2="260" y2="60" />
        <line x1="150" y1="70" x2="260" y2="60" />
        <line x1="260" y1="60" x2="320" y2="105" />
        <line x1="150" y1="70" x2="95" y2="110" />
      </g>
      <g fill="#e0a030">
        <circle cx="200" cy="130" r="5" />
        <circle cx="150" cy="70" r="6" />
        <circle cx="260" cy="60" r="7" />
        <circle cx="320" cy="105" r="4" />
        <circle cx="95" cy="110" r="4" />
      </g>
      <ellipse cx="200" cy="330" rx="120" ry="14" fill="#000" fillOpacity=".35" />
    </svg>
  );
}