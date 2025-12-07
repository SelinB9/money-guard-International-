// src/components/dashboard/ButtonAddTransactions.jsx

import React from 'react';
import { useDispatch } from 'react-redux';
import { openModal } from '../../redux/finance/financeSlice'; 
// import styles from './ButtonAddTransactions.module.css'; // Stil dosyası
import styles from './ButtonAddTransaction.module.css'

function ButtonAddTransactions() {
    const dispatch = useDispatch();

    const handleOpenModal = () => {
        // financeSlice'taki openModal action'ını çağırıyoruz
        dispatch(openModal({ type: 'ADD' })); 
    };

    return (
        // Buton, CSS ile sağ alt köşeye sabitlenmelidir.
        <button 
            type="button" 
            className={styles.addTransactionButton} 
            onClick={handleOpenModal}
            title="Yeni İşlem Ekle"
        >
            {/* Figma'daki Artı (+) simgesi */}
            +
        </button>
    );
}

export default ButtonAddTransactions;