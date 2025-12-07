// src/components/common/Dropdown/CategorySelect.jsx (FİNAL ÇALIŞAN VERSİYON)

import React, { useState, useEffect } from 'react';
import styles from './CategorySelect.module.css';
import { fetchCategories } from '../../../redux/finance/financeThunks'; 
import { useDispatch, useSelector } from 'react-redux';

// Selector
const selectCategories = state => state.finance.categories; 

// Prop'ları RHF Controller'dan alıyoruz: field (value, onChange), errors (hata durumu)
function CategorySelect({ field, errors }) { 
    const dispatch = useDispatch();
    const categories = useSelector(selectCategories); 
    const [isOpen, setIsOpen] = useState(false);

    // ⚠️ KRİTİK: field.value ilk başta undefined/null olabilir. Boş string'e çevir.
    const currentValue = field.value || ''; 
    
    // 1. Veri Çekme İşlemi
    useEffect(() => {
        // Eğer kategori listesi boşsa, API'den çek
        if (categories.length === 0) {
            dispatch(fetchCategories());
        }
    }, [dispatch, categories.length]); 
    
    // 2. Dropdown Açma/Kapama İşlevi
    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    // 3. Dış Tıklama ve ESC Tuşu ile Kapatma İşlevi
    useEffect(() => {
        const handleOutsideClick = (e) => {
            // Dropdown'u ve kapsayıcıya tıklamayı kontrol et
            if (isOpen && !e.target.closest(`.${styles.categorySelectContainer}`)) {
                setIsOpen(false);
            }
        };
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };
        
        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    // 4. Seçili Adı Hesaplama
    const selectedCategoryName = categories.find(cat => cat.id === currentValue)?.name || 'Select a category';


    // 5. Seçim Yapıldığında RHF'ye Bildirme
    const handleSelect = (categoryId, categoryName) => {
        field.onChange(categoryId); // ⬅️ RHF'ye değeri bildir (UUID)
        setIsOpen(false);
    };

    // 6. Eksik Fonksiyon (Placeholder için, JSX'te çağrılmıyor ama kodda olmalı)
    // useEffect(() => { /* Bu blok gereksiz hale geldi, selectedCategoryName doğrudan hesaplanıyor */ }, [currentValue, categories]);
    

    return (
        <div className={styles.categorySelectContainer}>
            {/* Görünür Olan Kısım */}
            <div 
                className={styles.displayInput} 
                onClick={toggleDropdown}
            >
                <span className={styles.selectedText}>
                    {selectedCategoryName}
                </span>
                {/* Ok ikonu */}
                <span className={`${styles.arrow} ${isOpen ? styles.arrowUp : ''}`}>
                    &#9660; 
                </span>
            </div>

            {/* Dropdown Açılan Kısım */}
            {isOpen && (
                <ul className={styles.dropdownList}>
                    {/* DİNAMİK LİSTE KULLANILIYOR */}
                    {categories.length > 0 ? (
                        categories.map((category) => (
                            <li 
                                key={category.id} 
                                className={`${styles.dropdownItem} ${currentValue === category.id ? styles.selectedItem : ''}`}
                                onClick={() => handleSelect(category.id, category.name)}
                            >
                                {category.name}
                            </li>
                        ))
                    ) : (
                        <li className={styles.dropdownItem}>Kategoriler yükleniyor...</li>
                    )}
                </ul>
            )}
            
            {/* Hata mesajı */}
            {errors?.category && <p className={styles.errorMessage}>{errors.category.message}</p>}
        </div>
    );
}

export default CategorySelect;