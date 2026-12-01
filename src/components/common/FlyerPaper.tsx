import React from 'react';

interface FlyerPaperProps {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  onClick: (e: React.MouseEvent) => void;
  collected?: boolean;
}

export const FlyerPaper: React.FC<FlyerPaperProps> = ({
  x,
  y,
  rotate = -8,
  scale = 1,
  onClick,
  collected = false,
}) => {
  if (collected) return null;

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
      onClick={(e) => {
        e.stopPropagation();
        onClick(e);
      }}
      className="cursor-pointer"
    >
      <path
        d="M0 0 L24 2 L22 30 L-2 28 Z"
        fill="#FFF8DF"
        stroke="#5C534E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="4" y1="7" x2="18" y2="8" stroke="#9BBCE0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3.5" y1="13" x2="17.5" y2="14" stroke="#B9B0A8" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="3" y1="19" x2="15" y2="20" stroke="#B9B0A8" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="17" cy="23" r="2.2" fill="#E8B4B8" />
    </g>
  );
};
