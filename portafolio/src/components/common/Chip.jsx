import React from 'react';

function Chip({ 
  children, 
  onClick, 
  variant = 'default', 
  className = '',
  icon,
  avatar,
  style = {}
}) {
  const chipClasses = `chip chip-${variant} ${className}`.trim();

  return (
    <div 
      className={chipClasses}
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }}
    >
      {avatar && <img src={avatar} alt="" className="chip-avatar" loading="lazy" />}
      {icon && <span className="chip-icon">{icon}</span>}
      <span className="chip-label">{children}</span>
    </div>
  );
}

export default Chip;