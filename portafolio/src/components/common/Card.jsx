import React from 'react';

function Card({ 
  children, 
  className = '', 
  onClick, 
  variant = 'default',
  hoverable = false 
}) {
  const cardClasses = `
    card 
    ${variant} 
    ${hoverable ? 'card-hoverable' : ''} 
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div 
      className={cardClasses}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {children}
    </div>
  );
}

export default Card;