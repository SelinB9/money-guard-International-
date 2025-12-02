import React from 'react';
// CSS modülünü import ediyoruz
import styles from './CategorySelect.css'; 

// Kategori verileri (Değişmedi, sadece CSS'e odaklanıyoruz)
const MOCK_CATEGORIES = [
    { id: '1', name: 'Main expenses', type: 'EXPENSE' },
    { id: '2', name: 'Products', type: 'EXPENSE' },
    { id: '3', name: 'Car', type: 'EXPENSE' },
    { id: '4', name: 'Self care', type: 'EXPENSE' },
    { id: '5', name: 'Child care', type: 'EXPENSE' },
    { id: '6', name: 'Household products', type: 'EXPENSE' },
    { id: '7', name: 'Education', type: 'EXPENSE' },
    { id: '8', name: 'Leisure', type: 'EXPENSE' },
    { id: '9', name: 'Other expenses', type: 'EXPENSE' },
    { id: '10', name: 'Entertainment', type: 'EXPENSE' },
    { id: '11', name: 'Maaş', type: 'INCOME' },
    { id: '12', name: 'Ek Gelir', type: 'INCOME' },
];

/**
 * Özelleştirilmiş kategori seçme bileşeni.
 * @param {object} props - Bileşen özellikleri.
 * @param {boolean} isIncome - İşlemin Gelir (true) mi, Gider (false) mi olduğunu belirtir.
 * @param {object} register - React Hook Form'dan gelen register fonksiyonu.
 * @param {object} errors - React Hook Form'dan gelen hata objesi.
 */
function CategorySelect({ isIncome, register, errors }) {
    // İşlem tipine göre filtrelenmiş kategori listesi
    const filteredCategories = MOCK_CATEGORIES.filter(
        cat => cat.type === (isIncome ? 'INCOME' : 'EXPENSE')
    );
    
    return (
        <div className={styles.categorySelectWrapper}>
            <select
                // KRİTİK DÜZELTME: selectField sınıfını buraya ekliyoruz!
                className={styles.selectField}
            
                {...register('categoryId', { required: "Kategori seçimi zorunludur." })}
                defaultValue=""
            >
                <option value="" disabled hidden>Select a category</option>
                {filteredCategories.map(cat => (
                    // Option stili için modül sınıfı kullanıldı
                    <option key={cat.id} value={cat.id} className={styles.selectOption}>{cat.name}</option>
                ))}
            </select>
        
            {/* Hata mesajı */}
            {errors.categoryId && <p className={styles.errorMessage}>{errors.categoryId.message}</p>}
        </div>
    );
}
    export default CategorySelect;