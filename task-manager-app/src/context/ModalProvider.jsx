import React, { createContext, useContext } from 'react';
import useModal from '../hooks/useModal';
import Modal from '../components/Modal';

const ModalContext = createContext();

export const useModalContext = () => {
  return useContext(ModalContext);
};

export const ModalProvider = ({ children }) => {
  const {
    isOpen,
    modalConfig,
    openModal,
    closeModal,
    confirm,
    alert
  } = useModal();

  return (
    <ModalContext.Provider value={{ openModal, closeModal, confirm, alert }}>
      {children}
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        title={modalConfig.title}
        onConfirm={modalConfig.onConfirm}
        onCancel={modalConfig.onCancel}
        confirmText={modalConfig.confirmText}
        cancelText={modalConfig.cancelText}
        type={modalConfig.type}
      >
        {modalConfig.content}
      </Modal>
    </ModalContext.Provider>
  );
};

