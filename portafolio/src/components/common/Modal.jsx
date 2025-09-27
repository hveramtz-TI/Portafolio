import React from 'react';
import Button from './Button';

function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children,
  className = ''
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className={`modal-content ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <Button 
            variant="close" 
            onClick={onClose}
            className="modal-close-btn"
          >
            ×
          </Button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;