import React, { memo, useEffect } from 'react';

/**
 * Custom Modal component for popups and confirmations
 * Matches the app's UI design
 */
const Modal = memo(({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  onConfirm, 
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'default' // 'default', 'danger', 'warning'
}) => {
  // Handle ESC key press
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'danger':
        return {
          confirmButton: 'modal-button danger',
          icon: '⚠️'
        };
      case 'warning':
        return {
          confirmButton: 'modal-button warning',
          icon: '💡'
        };
      default:
        return {
          confirmButton: 'modal-button primary',
          icon: '💬'
        };
    }
  };

  const typeStyles = getTypeStyles();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <span className="modal-icon">{typeStyles.icon}</span>
            <h3>{title}</h3>
          </div>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div className="modal-body">
          {children}
        </div>
        
        {(onConfirm || onCancel) && (
          <div className="modal-footer">
            {onCancel && (
              <button 
                className="modal-button secondary" 
                onClick={onCancel}
                autoFocus={type !== 'danger'}
              >
                {cancelText}
              </button>
            )}
            {onConfirm && (
              <button 
                className={typeStyles.confirmButton}
                onClick={onConfirm}
                autoFocus={type === 'danger'}
              >
                {confirmText}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

Modal.displayName = 'Modal';

export default Modal;
