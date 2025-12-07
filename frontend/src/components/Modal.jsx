import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black bg-opacity-30 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg px-8 pb-8 pt-4 w-11/12 max-w-xl shadow-lg border border-[#E5E7EB]"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="ml-auto block text-[#9CA3AF] hover:text-[#6B7280] text-4xl rotate-45 cursor-pointer transition">+</button>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
