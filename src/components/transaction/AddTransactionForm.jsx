// src/components/transaction/AddTransactionForm.jsx
import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import TransactionValidationSchema from '../../validation/TransactionValidation';
import { useDispatch, useSelector } from 'react-redux';
import { addTransaction } from '../../redux/finance/financeThunks';
import { closeModal } from '../../redux/finance/financeSlice';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from './AddTransactionForm.module.css';
import CategorySelect from '../common/Dropdown/CategorySelect'; // Varsayım: Doğru yol
import dateIcon from '../../assets/icons/mailIcon1.png'


function AddTransactionForm() {
    const dispatch = useDispatch();
    const isLoading = useSelector((state) => state.global.isLoading);
    const incomeCategoryId = useSelector(state => state.finance.incomeCategoryId);

    // Yükleme sırasında butonu tamamen devre dışı bırak.
    const isCategoriesLoading = useSelector(state => state.finance.isCategoriesLoading); 
    const isSubmitDisabled = isLoading || isCategoriesLoading;
    
    const [transactionType, setTransactionType] = useState('income');
    const isIncome = transactionType === 'income';

    const {
        register,
        handleSubmit, // ⬅️ Hata Giderildi: useForm'dan ayırıldı
        control,
        setValue,
        formState: { errors },
    } = useForm({
       resolver: yupResolver(TransactionValidationSchema), // ⬅️ Varsayım: Eklenmesi gereken kısım
        defaultValues: {
            type: 'income',
            date: new Date(),
            amount: '',
            comment: '',
            categoryId: '',
        }
    });

    
    const handleTypeChange = (newType) => {
        setTransactionType(newType);
        setValue('type', newType);
        if (newType === 'income') {
            setValue('categoryId', '');
        }
    };

    const handleToggle = () => { // ⬅️ Hata Giderildi: Fonksiyonel olarak tanımlandı
        handleTypeChange(isIncome ? 'expense' : 'income');
    };

    const onSubmit = (data) => {
       // ⚠️ KRİTİK KONTROL: Eğer gelir işlemi seçiliyse ve ID henüz yüklenmediyse bekle
    if (data.type === 'income' && !incomeCategoryId) {
        // Bu durum, kategorilerin yüklenmesinin beklenmesi gerektiğini gösterir.
        // Genellikle uygulama ilk açıldığında oluşur.
        return alert("Gelir kategorisi bilgisi henüz yüklenemedi. Lütfen bekleyin veya sayfayı yenileyin.");
    }
    
    // 2. API DATA OLUŞTURMA
    const apiData = {
        transactionDate: data.date.toISOString(),
        type: data.type.toUpperCase(), 
        comment: data.comment,
        amount: Number(data.amount),
        
        // 3. categoryId ataması: (NİHAİ VE DOĞRU KISIM)
        categoryId: data.type === 'expense' 
                        ? data.categoryId      // Giderse: Kullanıcının seçtiği ID
                        : incomeCategoryId,    // ⬅️ Gelirse: Redux'tan çekilen sabit ID
    };

    // 4. EXPENSE KONTROLÜ (Gider için kategori seçimi zorunlu)
    if (apiData.type === 'EXPENSE' && !apiData.categoryId) {
        return alert("Please choose a category for expense.");
    }

    // 5. DISPATCH
    dispatch(addTransaction(apiData))
        .unwrap()
        .then(() => dispatch(closeModal())) // Başarılıysa modalı kapat
            .catch((err) => {
                 console.error("İşlem eklenirken hata oluştu:", err);
                 // Detaylı hata mesajı göstermek faydalı olabilir
                 alert(`Error: ${err.message || 'İşlem eklenemedi.'}`); 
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