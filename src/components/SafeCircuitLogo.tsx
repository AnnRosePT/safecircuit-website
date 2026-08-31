import React from 'react';

interface SafeCircuitLogoProps {
  className?: string;
  withBackground?: boolean;
}

export const SafeCircuitLogo: React.FC<SafeCircuitLogoProps> = ({
  className = "w-full max-w-[800px] h-auto",
  withBackground = false,
}) => {
  return (
    <div className={`flex items-center justify-center ${withBackground ? 'bg-white p-2' : ''} ${className}`}>
      <img 
        src="/logo.jpg" 
        alt="Safe Circuit Logo" 
        className="w-full h-full object-contain"
      />
    </div>
  );
};
