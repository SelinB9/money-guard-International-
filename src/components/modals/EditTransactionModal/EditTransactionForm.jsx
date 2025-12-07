// src/components/modals/EditTransactionModal/EditTransactionForm.jsx

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import styles from './EditTransactionForm.module.css'; // Yeni stil dosyası
import TransactionValidationSchema from '../../../validation/TransactionValidation'; 
import { useDispatch } from 'react-redux';
import styles from './EditTransactionForm.module.css';
// Thunks ve Actions
// import { editTransaction } from '../../../redux/finance/financeThunks'; 
// import { closeModal } from '../../../redux/finance/financeSlice'; 
import DatePicker from 'react-datepicker'; 
import 'react-datepicker/dist/react-datepicker.css'; 

function EditTransactionForm({ transactionToEdit, onClose }) { // onClose prop'unu ekledik
    const dispatch = useDispatch();
    const isLoading = useSelector(state => state.global.isLoading);
    
    // Varsayılan değerler, düzenlenecek işlemden alınır
    const { handleSubmit, control, formState: { errors }, register } = useForm({
        resolver: yupResolver(TransactionValidationSchema),
        defaultValues: {
            // Edit Modalında sadece miktar, tarih ve yorum düzenlenir
            amount: transactionToEdit.amount.toString(),
            // Tarihi ISO string'den Date objesine çevir
            date: new Date(transactionToEdit.transactionDate), 
            comment: transactionToEdit.comment,
        }
    });

    const isExpense = transactionToEdit.type === 'expense';
    
    const onSubmit = (data) => {
        // Düzenlenecek işlem verilerini hazırla (Sadece değişen alanlar)
        const updatedData = {
            transactionDate: data.date.toISOString(), 
            amount: Number(data.amount),
            comment: data.comment,
        };

        // dispatch(editTransaction({ transactionId: transactionToEdit.id, updatedData })); 

        // Başarılı olursa modaldan gelen onClose'u çağır (veya Redux closeModal)
        // onClose(); 
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.formContainer}>
            
            {/* 1. Başlık */}
            <h2 className={styles.title}>Edit transaction</h2>
            
            {/* 2. GÖRÜNÜM: Income / Expense Metni (Statik) */}
            <div className={styles.typeDisplay}>
                <span className={transactionToEdit.type === 'income' ? styles.incomeText : styles.expenseText}>
                    {transactionToEdit.type.toUpperCase()}
                </span>
            </div>

            {/* 3. Miktar ve Tarih Alanı */}
            <div className={styles.inputRow}>
                {/* Miktar (Pre-filled) */}
                <input
                    type="number"
                    placeholder="0.00"
                    className={`${styles.inputField} ${styles.amountInput}`}
                    {...register('amount')}
                />
                
                {/* Tarih (DatePicker) */}
                <Controller
                    control={control}
                    name="date"
                    render={({ field }) => (
                        <div className={styles.datePickerWrapper}>
                            <DatePicker
                                selected={field.value}
                                onChange={(date) => field.onChange(date)}
                                dateFormat="dd.MM.yyyy"
                                className={styles.datePicker}
                                maxDate={new Date()}
                            />
                            {/* Takvim ikonu */}
                            {/* <img src={dateIcon} alt="Tarih ikonu" className={styles.dateIcon}/> */}
                        </div>
                    )}
                />
            </div>
            {errors.amount && <p className={styles.errorMessage}>{errors.amount.message}</p>}
            {errors.date && <p className={styles.errorMessage}>{errors.date.message}</p>}


            {/* 4. Yorum (Pre-filled) */}
            <div className={styles.inputGroup}>
                <input
                    type="text"
                    placeholder="Comment"
                    className={styles.inputField}
                    {...register('comment')}
                />
                {errors.comment && <p className={styles.errorMessage}>{errors.comment.message}</p>}
            </div>

            {/* 5. Butonlar */}
            <button type="submit" disabled={isLoading} className={`${styles.button} ${styles.saveButton}`}>
                {isLoading ? 'SAVING...' : 'SAVE'}
            </button>
            
            <button type="button" onClick={onClose} className={`${styles.button} ${styles.cancelButton}`}>
                CANCEL
            </button>
        </form>
    );
}

export default EditTransactionForm;