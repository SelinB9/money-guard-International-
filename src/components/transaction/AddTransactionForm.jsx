// src/components/transaction/AddTransactionForm.jsx

import React, { useState } from 'react';
// Form Yönetimi ve Doğrulama
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import TransactionValidationSchema from '../../validation/TransactionValidation';

// Redux
import { useDispatch, useSelector } from 'react-redux';
import { addTransaction } from '../../redux/finance/financeThunks';
import { closeModal } from '../../redux/finance/financeSlice';

// Components
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from './AddTransactionForm.module.css';
import dateIcon from '../../assets/icons/mailIcon1.png';
import CategorySelect from '../common/Dropdown/CategorySelect';

// ⚠️ KRİTİK 1: UUID REGEX TANIMINI EKLE (Fonksiyon dışında olmalı)
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i; 
const selectCategories = state => state.finance.categories; 


function AddTransactionForm() {
    const dispatch = useDispatch();
    const categories = useSelector(selectCategories); // Kategori listesi çekiliyor
    const isLoading = useSelector((state) => state.global.isLoading);

    const [transactionType, setTransactionType] = useState('income');
    const isIncome = transactionType === 'income';

    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(TransactionValidationSchema),
        defaultValues: {
            type: 'income',
            amount: '',
            date: new Date(),
            categoryId: '',
            comment: '',
        },
    });

    const handleClose = () => dispatch(closeModal());

    const handleTypeChange = (newType) => {
        setTransactionType(newType);
        setValue('type', newType);
        if (newType === 'income') {
            setValue('categoryId', '');
        }
    };

    const handleToggle = () => {
        handleTypeChange(isIncome ? 'expense' : 'income');
    };

    // ⬇️ KRİTİK: Bu değişkenler, butonu disable etmek için burada tanımlanmalı.
    const isCategoriesLoading = useSelector(state => state.finance.isCategoriesLoading); 
    const isSubmitDisabled = isLoading || isCategoriesLoading;
    
    const onSubmit = (data) => {
        let incomeCategoryId = null;

        // 1. INCOME KATEGORİSİ UUID'SİNİ BULMA (TÜR KONTROLÜ İLE)
        if (data.type === 'income') {
            
            // ⚠️ KRİTİK: Kategoriler yüklenmediyse, gönderimi engelle
            if (categories.length === 0) {
                 alert("HATA: Kategori verileri henüz yüklenmedi. Lütfen bir saniye bekleyip tekrar deneyin.");
                 // Kategorileri yeniden çekmeyi tetikleyebiliriz: dispatch(fetchCategories());
                 return; 
            }

            // Hata Giderici: c.type === 'INCOME' kullanarak güvenilir arama yapıyoruz.
            const incomeCategory = categories.find(c => c.type === 'INCOME'); 
            
            if (incomeCategory) {
                incomeCategoryId = incomeCategory.id;
            } else {
                alert("HATA: API'den 'INCOME' (Gelir) türünde kategori bulunamadı.");
                return; 
            }
        }
        
        // 2. API DATA OLUŞTURMA
        const apiData = {
            transactionDate: data.date.toISOString(),
            type: data.type.toUpperCase(), // ENUM formatı düzeltildi
            comment: data.comment,
            amount: Number(data.amount),
            
            // 3. categoryId ataması
            categoryId: data.type === 'expense' 
                        ? data.categoryId 
                        : incomeCategoryId, // ⬅️ Income UUID'si gönderiliyor
        };

        // 4. EXPENSE VE UUID KONTROLÜ (Ekstra güvenlik)
        if (apiData.type === 'EXPENSE') {
            if (!apiData.categoryId) {
                return alert("Please choose a category for expense.");
            }
            if (!uuidRegex.test(apiData.categoryId)) { 
                return alert("Selected category id is invalid (Format Error).");
            }
        }

        // 5. DISPATCH
        dispatch(addTransaction(apiData))
            .unwrap()
            .then(() => dispatch(closeModal()))
            .catch((err) => {
                console.error("İşlem eklenirken hata oluştu:", err);
                alert(`Error: ${err}`);
            });
    };
    

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.formContainer}>
            <h2 className={styles.title}>Add transaction</h2>

            {/* TOGGLE */}
            <div className={styles.toggleSection}>
                <span
                    className={`${styles.toggleText} ${
                        isIncome ? styles.textIncomeActive : styles.textIncomeInactive
                    }`}
                    onClick={() => handleTypeChange('income')}
                >
                    Income
                </span>

                <div className={styles.switchOuter} onClick={handleToggle}>
                    <div
                        className={`${styles.switchToggle} ${
                            !isIncome ? styles.toggleTranslate : ''
                        }`}
                    >
                        <span
                            className={`${styles.toggleSign} ${
                                isIncome ? styles.signIncome : styles.signExpense
                            }`}
                        >
                            {isIncome ? '+' : '-'}
                        </span>
                    </div>
                </div>

                <span
                    className={`${styles.toggleText} ${
                        !isIncome ? styles.textExpenseActive : styles.textExpenseInactive
                    }`}
                    onClick={() => handleTypeChange('expense')}
                >
                    Expense
                </span>
            </div>

            {/* CATEGORY — SADECE EXPENSE */}
            {!isIncome && (
                <div className={styles.inputGroup}>
                    <Controller
                        name="categoryId"
                        control={control}
                        render={({ field }) => (
                            <CategorySelect field={field} errors={errors} />
                        )}
                    />
                    {errors.categoryId && (
                        <p className={styles.error}>{errors.categoryId.message}</p>
                    )}
                </div>
            )}

            {/* AMOUNT + DATE */}
            <div className={styles.inputRow}>
                <input
                    type="number"
                    placeholder="0.00"
                    className={`${styles.inputField} ${styles.amountInput}`}
                    {...register('amount')}
                />
                {errors.amount && <p className={styles.error}>{errors.amount.message}</p>}

                <Controller
                    name="date"
                    control={control}
                    render={({ field }) => (
                        <div className={styles.dateIcon}>
                            <DatePicker
                                selected={field.value}
                                onChange={field.onChange}
                                dateFormat="dd.MM.yyyy"
                                className={styles.datePicker}
                                maxDate={new Date()}
                            />
                            <img src={dateIcon} alt="date icon" />
                        </div>
                    )}
                />
            </div>

            {/* COMMENT */}
            <div className={styles.inputGroup}>
                <input
                    type="text"
                    placeholder="Comment"
                    className={styles.inputField}
                    {...register('comment')}
                />
            </div>

            {/* BUTTONS */}
            <button
                type="submit"
                disabled={isSubmitDisabled}
                className={`${styles.button} ${styles.addButton}`}
            >
                {isLoading ? 'ADDING...' : 'ADD'}
            </button>

            <button
                type="button"
                onClick={() => dispatch(closeModal())}
                className={`${styles.button} ${styles.cancelButton}`}
            >
                CANCEL
            </button>
        </form>
    );
}

export default AddTransactionForm;