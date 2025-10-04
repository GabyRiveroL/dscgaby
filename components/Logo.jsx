export default function Logo({ className = "w-44" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="56"
        height="56"
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-md"
      >
        <defs>
          <linearGradient id="gold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#F3D27B" />
            <stop offset="50%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#8C6A12" />
          </linearGradient>
          <linearGradient id="blue" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0A3D91" />
            <stop offset="100%" stopColor="#06285F" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#blue)" />
        <circle cx="32" cy="32" r="27" fill="none" stroke="url(#gold)" strokeWidth="2.5" />
        <path
          d="M44 24c-2.8-4.4-7.4-7-12.5-7C22 17 16 24 16 32s6 15 15.5 15c5.1 0 9.7-2.6 12.5-7"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M32 22l6 0-6 10h6l-12 16 4-12h-6l8-14z" fill="url(#gold)" />
      </svg>
      <div className="leading-tight">
        <div className="text-xl md:text-2xl font-extrabold tracking-tight text-brand-blue">COMPUSOL</div>
        <div className="text-xs md:text-sm text-gray-600">Soluciones asertivas, justo cuando las necesitas</div>
      </div>
    </div>
  );
}
