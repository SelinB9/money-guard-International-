// src/components/transaction/TransactionsTable/TransactionsTable.jsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TransactionItem from '../TransactionItem/TransactionItem'; // Satır bileşenini import et
import styles from './TransactionsTable.module.css'; // Stil dosyasını import et

// Thunks ve Selectors (Varsayım: finance slice'tan çekiliyor)
import { fetchAllTransactions } from '../../../redux/finance/financeThunks';
// import { selectTransactions, selectFinanceIsLoading } from '../../../redux/finance/financeSelectors';

function TransactionsTable() {
    const dispatch = useDispatch();
    
    // ⚠️ Dinamik veriler Redux'tan çekilmeli
    // const transactions = useSelector(selectTransactions); 
    // const isLoading = useSelector(selectFinanceIsLoading); 

    // Geçici statik veri (Görünümü test etmek için)
    const transactions = [
        { id: 't1', date: '04.01.2023', type: 'expense', category: 'Car', comment: 'Gas', amount: 300.00 },
        { id: 't2', date: '05.01.2023', type: 'income', category: 'Income', comment: 'January Salary', amount: 8000.00 },
        { id: 't3', date: '07.01.2023', type: 'expense', category: 'Products', comment: 'Groceries for the week', amount: 1000.00 },
        { id: 't4', date: '10.01.2023', type: 'expense', category: 'Leisure', comment: 'Cinema and dinner', amount: 250.00 },
    ];

    // Bileşen yüklendiğinde işlemleri çek
    useEffect(() => {
        // dispatch(fetchAllTransactions()); // ⬅️ API'den veriyi çek
    }, [dispatch]);

    // if (isLoading) return <p>İşlemler yükleniyor...</p>;

    if (!transactions || transactions.length === 0) {
        return (
            <div className={styles.tableContainer}>
                <p className={styles.placeholder}>Henüz işlem kaydınız bulunmamaktadır.</p> 
            </div>
        );
    }

    // [Image of Dashboard with table]

    return (
        <div className={styles.tableContainer}>
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Category</th>
                            <th>Comment</th>
                            <th>Sum</th>
                            <th></th> {/* Eylem Butonları için sütun */}
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(transaction => (
                            <TransactionItem key={transaction.id} transaction={transaction} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TransactionsTable;