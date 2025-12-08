import { createSlice } from '@reduxjs/toolkit';
// ⚠️ KRİTİK: Tüm CRUD thunk'larını import ediyoruz
import {
    fetchAllTransactions, addTransaction, deleteTransaction,
    editTransaction, fetchCategories
} from './financeThunks';


const initialState = {
transactions: [],
 totalBalance: 0,
 isLoading: false,
 error: null,
 isModalOpen: false,
 modalType: null,
 editingTransaction: null,
    categories: [],
    isCategoriesLoading: false, // ⬅️ YENİ BAYRAK
    incomeCategoryId: null,
};

const financeSlice = createSlice({
 name: 'finance',
 initialState,
 reducers: {
 clearFinanceError: (state) => { state.error = null; },
 openModal: (state, action) => {
 state.isModalOpen = true;
 state.modalType = action.payload.type;
 state.editingTransaction = action.payload.transaction || null;
 },
 closeModal: (state) => {
 state.isModalOpen = false;
 state.modalType = null;
 state.editingTransaction = null;
 },
 },

 extraReducers: (builder) => {
        builder
    
// --- API'den gelen gerçek kategorileri kaydet ---
        .addCase(fetchCategories.pending, (state) => {
            state.isCategoriesLoading = true;
            state.incomeCategoryId = null; // Beklerken temizle
        })
        .addCase(fetchCategories.fulfilled, (state, action) => {
            state.isCategoriesLoading = false;
            state.categories = action.payload;

            // 2. GÜNCELLEME: Kategoriler listesinden "Income" ID'sini bulma
            const incomeCategory = action.payload.find(cat => cat.name === 'Income');
            
            if (incomeCategory) {
                // Eğer bulunursa, ID'yi state'e kaydet
                state.incomeCategoryId = incomeCategory.id;
            } else {
                // Bulunamazsa null bırak (veya hata mesajı gösterilebilir)
                state.incomeCategoryId = null; 
            }
        })
        .addCase(fetchCategories.rejected, (state, action) => {
            state.isCategoriesLoading = false;
            // 3. GÜNCELLEME: Hata durumunda ID'yi temizle
            state.incomeCategoryId = null; 
            // Opsiyonel: Kategori yükleme hatasını da kaydetmek isterseniz:
            state.error = action.payload || 'Kategori listesi yüklenemedi.'; 
        })
            
// --- FETCH ALL TRANSACTIONS (Başarılı) ---
 .addCase(fetchAllTransactions.fulfilled, (state, action) => {
 state.isLoading = false;
 state.error = null;
 state.transactions = action.payload.transactions;
 state.totalBalance = action.payload.totalBalance;
 })

 // --- ADD TRANSACTION (Başarılı) ---
 .addCase(addTransaction.fulfilled, (state, action) => {
 state.isLoading = false;
 state.error = null;
 // Yeni işlemi listeye ekle
 state.transactions.unshift(action.payload.newTransaction); 
// Yeni bakiyeyi güncelle
 state.totalBalance = action.payload.newBalance; 
 state.isModalOpen = false;
 state.modalType = null;
 })
            
         // 🛑 KRİTİK EKLEME: DELETE TRANSACTION
            .addCase(deleteTransaction.fulfilled, (state, action) => {
                state.isLoading = false;
                state.error = null;
                const deletedId = action.payload;
                // Silinen işlemi listeden çıkar
                state.transactions = state.transactions.filter(t => t.id !== deletedId);
                // NOT: totalBalance'ın doğru güncellenmesi için fetchAllTransactions çağrılmalı veya backend yeni bakiyeyi dönmeli.
                // Şimdilik sadece listeden kaldırıyoruz.
            })
            
            // 🛑 KRİTİK EKLEME: EDIT TRANSACTION
            .addCase(editTransaction.fulfilled, (state, action) => {
                state.isLoading = false;
                state.error = null;
                const { updatedTransaction, newBalance } = action.payload; // Varsayım: Backend dönüyor
                
                // Listede eski işlemi güncel işlemle değiştir
                const index = state.transactions.findIndex(t => t.id === updatedTransaction.id);
                if (index !== -1) {
                    state.transactions[index] = updatedTransaction;
                }
                
                // Yeni bakiyeyi güncelle
                state.totalBalance = newBalance;
                
                // Modalı kapat
                state.isModalOpen = false;
                state.modalType = null;
                state.editingTransaction = null;
            })
            
            // Tüm Thunk'lar için ortak PENDING (yükleniyor) durumu
            .addMatcher(
                (action) => action.type.startsWith('finance/') && action.type.endsWith('/pending'),
                (state) => {
                    state.isLoading = true;
                    state.error = null;
                }
            )

            // Tüm Thunk'lar için ortak REJECTED (hata) durumu
            .addMatcher(
                (action) => action.type.startsWith('finance/') && action.type.endsWith('/rejected'),
                (state, action) => {
                    state.isLoading = false;
                    state.error = action.payload || 'Bilinmeyen bir finansal işlem hatası oluştu.';
                }
            )
    },
    });

export const { clearFinanceError,openModal,closeModal} = financeSlice.actions;
export const financeReducer = financeSlice.reducer;