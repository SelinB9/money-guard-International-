import { createSlice } from '@reduxjs/toolkit';

// Thunk'ları burada import edeceğiz (şimdilik boş bıraktık)

 import { fetchAllTransactions, addTransaction } from './financeThunks';





const initialState = {

    transactions: [], // Tüm finansal işlemleri tutar

    totalBalance: 0, // Kullanıcının toplam bakiyesi

    isLoading: false,

    error: null,

    // İşlem modalını yönetmek için state'ler

    isModalOpen: false,

    modalType: null, // 'ADD' veya 'EDIT'

    editingTransaction: null, // Düzenlenmekte olan işlem objesi

};



const financeSlice = createSlice({

    name: 'finance',

    initialState,

    reducers: {

        // Hata temizleme, yerel state güncellemeleri vb. için yer tutucu

        clearFinanceError: (state) => {

            state.error = null;

        },

        // Modal açma işlemi

        openModal: (state, action) => {

            state.isModalOpen = true;

            // Payload ile modal tipini ve düzenlenecek işlemi ayarlar

            state.modalType = action.payload.type;

            state.editingTransaction = action.payload.transaction || null;

        },

        // Modal kapatma işlemi

        closeModal: (state) => {

            state.isModalOpen = false;

            state.modalType = null;

            state.editingTransaction = null;

        },

    },



      extraReducers: (builder) => {

          builder

            // --- FETCH ALL TRANSACTIONS (Başarılı) ---

            .addCase(fetchAllTransactions.fulfilled, (state, action) => {

                state.isLoading = false;

                state.error = null;

               

                // İşlem listesini state'e atar.

                state.transactions = action.payload;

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