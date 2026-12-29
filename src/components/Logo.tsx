import React from 'react';

interface LogoProps {
  inverted?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ inverted = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="34"
        viewBox="0 0 32 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 1.5L4 6.2V15.4C4 23.1 9.1 29.8 16 32.5C22.9 29.8 28 23.1 28 15.4V6.2L16 1.5Z"
          fill={inverted ? '#EF4444' : '#DC2626'}
        />
        <path
          d="M16 7.5C16 7.5 9.8 14.3 9.8 18.6C9.8 22.024 12.576 24.8 16 24.8C19.424 24.8 22.2 22.024 22.2 18.6C22.2 14.3 16 7.5 16 7.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M14.7 15.6H17.3V18.2H19.9V20.8H17.3V23.4H14.7V20.8H12.1V18.2H14.7V15.6Z"
          fill={inverted ? '#EF4444' : '#DC2626'}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight whitespace-nowrap ${
            inverted ? 'text-white' : 'text-medical-600'
          }`}
        >
          Lifesaver
        </span>
        <span
          className={`text-[10px] font-medium tracking-wide mt-0.5 whitespace-nowrap ${
            inverted ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          Donate · Save · Heal
        </span>
      </span>
    </span>
  );
};
