import { useState, useCallback } from 'react';

/**
 * Custom hook for managing modal state
 * @returns {Object} Modal state and controls
 */
const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: '',
    content: '',
    type: 'default',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    onConfirm: null,
    onCancel: null
  });

  const openModal = useCallback((config) => {
    setModalConfig(prevConfig => ({
      ...prevConfig,
      ...config
    }));
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    // Reset config after animation
    setTimeout(() => {
      setModalConfig({
        title: '',
        content: '',
        type: 'default',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        onConfirm: null,
        onCancel: null
      });
    }, 300);
  }, []);

  const confirm = useCallback((options) => {
    return new Promise((resolve) => {
      openModal({
        ...options,
        type: options.type || 'default',
        onConfirm: () => {
          resolve(true);
          closeModal();
        },
        onCancel: () => {
          resolve(false);
          closeModal();
        }
      });
    });
  }, [openModal, closeModal]);

  const alert = useCallback((options) => {
    return new Promise((resolve) => {
      openModal({
        ...options,
        type: options.type || 'default',
        onConfirm: () => {
          resolve(true);
          closeModal();
        },
        confirmText: options.confirmText || 'OK',
        showCancel: false
      });
    });
  }, [openModal, closeModal]);

  return {
    isOpen,
    modalConfig,
    openModal,
    closeModal,
    confirm,
    alert
  };
};

export default useModal;
