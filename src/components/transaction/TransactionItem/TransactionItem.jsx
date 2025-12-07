// src/components/transaction/TransactionItem/TransactionItem.jsx

import React from 'react';
import { useDispatch } from 'react-redux';
import styles from './TransactionItem.module.css'; 

// Thunks ve Actions
// import { deleteTransaction } from '../../../redux/finance/financeThunks'; 
// import { openModal } from '../../../redux/finance/financeSlice'; 

function TransactionItem({ transaction }) {
    const dispatch = useDispatch();
    
    // İşlem Türüne Göre Renk ve İşaret Belirleme
    const isExpense = transaction.type === 'expense'; 
    const amountClass = isExpense ? styles.expenseAmount : styles.incomeAmount;
    const typeSign = isExpense ? '-' : '+';
    
    // Miktarı formatlama (Örn: 300.00)
    const formattedAmount = transaction.amount.toFixed(2);


    const handleDelete = () => {
        if (window.confirm(`"${transaction.comment}" işlemini silmek istediğinizden emin misiniz?`)) {
            // dispatch(deleteTransaction(transaction.id)); // ⬅️ Silme işlemi
        }
    };
    
    const handleEdit = () => {
        // Düzenleme Modalını aç ve işlem verisini gönder
        // dispatch(openModal({ type: 'EDIT', transaction: transaction }));
    };

    return (
        <tr className={styles.row}>
            {/* 1. Date */}
            <td>{transaction.date}</td> 
            
            {/* 2. Type (+ / -) */}
            <td className={isExpense ? styles.expenseType : styles.incomeType}>
                {typeSign}
            </td>
            
            {/* 3. Category */}
            <td>{transaction.category}</td> 
            
            {/* 4. Comment */}
            <td>{transaction.comment}</td>
            
            {/* 5. Sum (Amount) */}
            <td className={amountClass}>
                {formattedAmount}
            </td>
            
            {/* 6. Action Butonları */}
            <td className={styles.actionCell}>
                {/* Düzenleme Butonu */}
                <button 
                    onClick={handleEdit} 
                    className={styles.editButton}
                    title="Düzenle"
                >
                    Edit
                </button>
                
                {/* Silme Butonu */}
                <button 
                    onClick={handleDelete} 
                    className={styles.deleteButton}
                    title="Sil"
                >
                    Delete
                </button>
            </td>
        </tr>
    );
}

export default TransactionItem;