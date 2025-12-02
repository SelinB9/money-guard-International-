import React, { useState } from "react";
// Gerçek Redux ve harici bileşen importları
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import styles from "./ModalAddTransaction.module.css";
import CategorySelect from "../../common/Dropdown/CategorySelect"; 

// GÖRECELİ YOL DÜZELTMELERİ BURADA YAPILDI: "../../" -> "../../../"
import { 
    clearFinanceError
} from "../../../redux/finance/financeSlice"; 
// Thunk'lar ayrı dosyadan import ediliyor (financeThunks.js)
import { 
    addTransaction, 
    fetchAllTransactions 
} from "../../../redux/finance/financeThunks"; 

function ModalAddTransaction({ closeModal }) { 
    const dispatch = useDispatch();

    // Redux state'ten finans verilerini çekme
    const { isLoading, error: financeError } = useSelector(state => state.finance);

    // Başlangıçta gider (Expense) olarak ayarla
    const [isIncome, setIsIncome] = useState(true); 

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm({
        defaultValues: {
            transactionType: 'EXPENSE', 
            amount: '',
            comment: '',
            categoryId: '',
            transactionDate: new Date().toISOString().substring(0, 10), 
        }
    });

    const handleClose = () => {
        closeModal();
        reset();
        // Redux'taki hata durumunu temizle
        dispatch(clearFinanceError()); 
    };

    const handleToggle = () => {
        const newIsIncome = !isIncome;
        setIsIncome(newIsIncome);
        // Form alanlarını güncelle
        setValue('transactionType', newIsIncome ? 'INCOME' : 'EXPENSE');
        setValue('categoryId', ''); 
    };

    const onSubmit = (data) => {
        // Miktarı negatif veya pozitif olarak ayarla
        const finalAmount = isIncome ? data.amount : -Math.abs(data.amount); 

        const payload = {
            ...data,
            amount: finalAmount,
        };

        // Redux thunk'ı dispatch et ve sonucu bekle
        dispatch(addTransaction(payload))
            .unwrap()
            .then(() => {
                // Başarılı olursa modalı kapat ve işlemleri yeniden yükle
                handleClose();
                dispatch(fetchAllTransactions()); 
            })
            .catch(error => {
                // Hata, thunk'ın rejection'ından gelir ve financeSlice tarafından yönetilmelidir.
                console.error("Transaction failed:", error);
            });
    };

    return (
        <div
            className={styles.overlay}
            onClick={handleClose}
        >
            <div
                className={styles.modalContainer}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={handleClose}
                    className={styles.closeButton}
                >
                    &times;
                </button>

                <h2 className={styles.title}>Add transaction</h2>

                <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>

                    {/* TOGGLE */}
                    <div className={styles.toggleSection}>
                        {/* Income Metni */}
                        <span className={`${styles.toggleText} ${isIncome ? styles.textIncomeActive : styles.textIncomeInactive}`}>
                            Income
                        </span>

                        {/* Switch Dış Yapısı */}
                        <div
                            className={`${styles.switchOuter} ${
                                isIncome ? styles.switchIncomeBg : styles.switchExpenseBg
                            }`}
                            onClick={handleToggle}
                        >
                            {/* Switch Topu */}
                            <div
                                className={`${styles.switchToggle} ${
                                    !isIncome ? styles.toggleTranslate : ""
                                }`}
                            >
                                {/* Artı/Eksi İşareti */}
                                <span className={`${styles.toggleSign} ${isIncome ? styles.signIncome : styles.signExpense}`}>
                                    {isIncome ? "+" : "-"}
                                </span>
                            </div>
                        </div>

                        {/* Expense Metni */}
                        <span className={`${styles.toggleText} ${!isIncome ? styles.textExpenseActive : styles.textExpenseInactive}`}>
                            Expense
                        </span>
                    </div>

                    {/* CategorySelect sadece EXPENSE (Gider) ise gösterilir */}
                    {!isIncome && (
                        <CategorySelect
                            isIncome={isIncome}
                            register={register}
                            errors={errors}
                        />
                    )}

                    {/* AMOUNT & DATE */}
                    <div className={styles.inputGroup}>
                        {/* AMOUNT Input */}
                        <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className={`${styles.inputField} ${styles.amountInput} ${isIncome ? styles.amountIncomeText : styles.amountExpenseText}`}
                            {...register('amount', {
                                required: "Miktar zorunludur.",
                                valueAsNumber: true,
                                min: { value: 0.01, message: "Miktar pozitif olmalıdır." }
                            })}
                        />
                         {errors.amount && <p className={styles.errorMessage}>{errors.amount.message}</p>}


                        {/* DATE Input */}
                        <div className={styles.dateInputWrapper}>
                            <input
                                type="date"
                                className={`${styles.inputField} ${styles.dateInput}`}
                                {...register('transactionDate', { required: "Tarih zorunludur." })}
                            />
                        </div>
                        {errors.transactionDate && <p className={styles.errorMessage}>{errors.transactionDate.message}</p>}
                    </div>
                    

                    {/* COMMENT */}
                    <input
                        type="text"
                        placeholder="Comment"
                        className={styles.inputField}
                        {...register('comment')}
                    />

                    {financeError && (
                        <p className={styles.errorMessage} style={{ marginTop: '1rem' }}>
                            {financeError}
                        </p>
                    )}

                    {/* BUTTONS */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`${styles.button} ${styles.addButton}`}
                    >
                        {isLoading ? "Ekleniyor..." : "ADD"}
                    </button>

                    <button
                        type="button"
                        onClick={handleClose}
                        className={`${styles.button} ${styles.cancelButton}`}
                    >
                        CANCEL
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ModalAddTransaction;