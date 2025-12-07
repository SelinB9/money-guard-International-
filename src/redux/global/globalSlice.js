// src/redux/global/globalSlice.js

import { createSlice } from '@reduxjs/toolkit';

const globalSlice = createSlice({
    name: 'global',
    initialState: {
        isLoading: false, // Yükleme durumunu izleyen bayrak
        isLogoutModalOpen: false, // Navbar'daki çıkış modalı için yeni bayrak
        // Diğer genel modal durumları buraya eklenebilir.
    },
    reducers: {
        // Thunk'lar dışından yükleme durumunu değiştirmek için
        setIsLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        // Çıkış Modalını Yönetmek İçin (Navbar için gerekli)
        openLogoutModal: (state) => {
            state.isLogoutModalOpen = true;
        },
        closeLogoutModal: (state) => {
            state.isLogoutModalOpen = false;
        },
        // Daha genel bir modal yöneticisi isterseniz, onu da buraya ekleyebilirsiniz.
        // openModal: (state, action) => { ... }
    },
});

export const { setIsLoading, openLogoutModal, closeLogoutModal } = globalSlice.actions;
export const globalReducer = globalSlice.reducer;