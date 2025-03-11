// src/components/DotPattern.tsx
import React from 'react';

interface DotPatternProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

const DotPattern: React.FC<DotPatternProps> = ({ size = 200, color = '#ffffff', style }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
    >
      <defs>
        <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill={color} />
        </pattern>
      </defs>
      <circle cx="100" cy="100" r="100" fill="url(#dots)" />
    </svg>
  );
};

export default DotPattern;
