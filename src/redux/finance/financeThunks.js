import { createAsyncThunk } from '@reduxjs/toolkit';
// Bu yolun, sizin API instance'ınızın (Axios/Fetch) bulunduğu yolla eşleştiğinden emin olun.
import instance from '../../utils/api'; 

// 1. Tüm İşlemleri Çekme Thunk'ı (Dashboard için)
export const fetchAllTransactions = createAsyncThunk(
    'finance/fetchAllTransactions',
    async (_, thunkAPI) => {
        try {
            // Sunucudan tüm işlemleri çek
            const response = await instance.get('/transactions'); 
            return response.data; 

        } catch (error) {
            const message = error.response?.data?.message || 'İşlem listesi yüklenirken bir hata oluştu.';
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// 2. YENİ İŞLEM EKLEME THUNK'I (Modal'dan çağrılan kısım)
// API uç noktası varsayımı: POST /api/transactions
export const addTransaction = createAsyncThunk(
    'finance/addTransaction',
    async (transactionData, thunkAPI) => {
        try {
            // Yeni işlemi API'ye POST et
            const response = await instance.post('/transactions', transactionData); 
            
            // Başarılı olursa, eklenen işlemi döndür (bu veri slice'a gider)
            return response.data; 

        } catch (error) {
            // Hata durumunda, hata mesajını yakala
            const message = error.response?.data?.message || 'İşlem eklenirken bir hata oluştu.';
            return thunkAPI.rejectWithValue(message);
        }
    }
);


