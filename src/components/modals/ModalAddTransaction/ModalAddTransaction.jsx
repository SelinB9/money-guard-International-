import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ModalBackdrop from '../ModalBackdrop';
import AddTransactionForm from '../../transaction/AddTransactionForm'; 
import styles from './ModalAddTransaction.module.css'; 

import { closeModal } from '../../../redux/finance/financeSlice'; 

function ModalAddTransaction() {
  const dispatch = useDispatch();
  
  // Finance slice'tan modal durumunu ve tipini kontrol et
  const isModalOpen = useSelector(state => state.finance.isModalOpen);
  const modalType = useSelector(state => state.finance.modalType);

  // Sadece 'ADD' tipi ve modal açıksa render et
  if (!isModalOpen || modalType !== 'ADD') {
    return null;
  }

  const handleClose = () => {
    dispatch(closeModal());
  };

  return (
    <ModalBackdrop onClose={handleClose}>
      <div className={styles.modalBody}>
        {/* Figma'daki çarpı butonu */}
        <button className={styles.closeButton} onClick={handleClose}>
          &times;
        </button>
        
        <AddTransactionForm />
      </div>
    </ModalBackdrop>
  );
}

export default ModalAddTransaction;