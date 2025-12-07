// src/components/currency/Currency.jsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import styles from './Currency.module.css'; 
// Thunks ve Selectors buraya gelecek (Daha önce kurguladık)


function Currency() {
    const dispatch = useDispatch();
    // ⚠️ Redux'tan kurları çekme ve yüklenme durumunu takip etme mantığı buraya gelecek.

    // Geçici statik veri (API'den gelene kadar)
    const displayRates = [
        { currency: 'USD', buy: '27.55', sale: '27.65' },
        { currency: 'EUR', buy: '30.00', sale: '30.10' },
    ];
    
    // useEffect(() => {
    //     dispatch(fetchCurrencyRates()); // Daha önce yazdığımız thunk
    // }, [dispatch]);
    
    // if (isLoading) return <p>Döviz Kurları Yükleniyor...</p>;

    return (
        <div className={styles.currencyContainer}>
            {/* Bu, Figma tasarımındaki sol sütundaki döviz tablosudur. */}
            <div className={styles.tableWrapper}>
                <table>
                    <thead>
                        <tr>
                            <th>Para Birimi</th>
                            <th>Alış</th>
                            <th>Satış</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayRates.map(item => (
                            <tr key={item.currency}>
                                <td>{item.currency}</td>
                                <td>{item.buy}</td>
                                <td>{item.sale}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Currency;