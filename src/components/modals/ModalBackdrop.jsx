import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from './ModalBackdrop.module.css'; 

const ModalBackdrop = ({ children, onClose }) => {
  // ESC tuşu ile kapatma mantığı
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Backdrop'a tıklandığında kapatma
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Portal ile modal-root'a render et
  return createPortal(
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      {/* Modal içeriği, Backdrop'ın içinde bir kutu olarak gösterilir */}
      <div className={styles.modalContent}>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root') 
  );
};

export default ModalBackdrop;