// src/components/modals/EditTransactionModal/EditTransactionModal.jsx

import React from 'react';
import ReactDOM from 'react-dom';
import EditTransactionForm from './EditTransactionForm';
import styles from '../ModalBackdrop/ModalBackdrop.module.css'; // ModalBackdrop stilini kullanıyoruz

function EditTransactionModal({ isOpen, onClose, transactionData }) {
    if (!isOpen || !transactionData) return null;

    return ReactDOM.createPortal(
        <div className={styles.backdrop} onClick={onClose}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                
                {/* Kapat butonu (X) */}
                <button onClick={onClose} className={styles.closeButton}>
                    &times;
                </button>

                {/* Formu Yükle */}
                <EditTransactionForm 
                    transactionToEdit={transactionData} 
                    onClose={onClose} // Formdan kapatma yetkisi
                />

            </div>
        </div>,
        document.getElementById('modal-root')
    );
}

export default EditTransactionModal;