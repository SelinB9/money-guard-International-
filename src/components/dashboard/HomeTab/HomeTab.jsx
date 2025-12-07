// src/components/dashboard/HomeTab/HomeTab.jsx

import React from 'react';
// import styles from './HomeTab.module.css'; // Stil dosyası

// Bileşenleri import et
import BalanceCard from '../BalanceCard/BalanceCard';
import Currency from '../../currency/CurrencyTab'; 
import TransactionsTable from '../../transaction/TransactionsTable/TransactionsTable';

function HomeTab() {
  return (
    <div className={styles.homeTabGrid}>
      {/* 1. Sol Sütun (Bakiye ve Kur) */}
      <div className={styles.leftColumn}>
        <BalanceCard />
        
        {/* Currency bileşeni Tablet/Desktop görünümünde solda görünmeli */}
        <Currency /> 
      </div>
      
      {/* 2. Sağ Sütun (İşlem Listesi) */}
      <div className={styles.rightColumn}>
        <TransactionsTable />
      </div>
    </div>
  );
}

export default HomeTab;