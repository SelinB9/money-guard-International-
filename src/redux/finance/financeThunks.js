import { createAsyncThunk } from '@reduxjs/toolkit';
import instance from '../../utils/api';
import { setIsLoading } from '../global/globalSlice';

/* ============================================================
   TOKEN KONTROL HELPER
============================================================ */
const checkToken = (thunkAPI) => {
  const token = thunkAPI.getState()?.auth?.token;

  if (!token) {
    thunkAPI.dispatch(setIsLoading(false));
    return thunkAPI.rejectWithValue("Token bulunamadı");
  }

  return token;
};

/* ============================================================
1. TÜM TRANSACTIONS GETİR
============================================================ */
export const fetchAllTransactions = createAsyncThunk(
  'finance/fetchAllTransactions',
  async (_, thunkAPI) => {
    const token = checkToken(thunkAPI);
    if (token?.payload === "Token bulunamadı") return token;

    thunkAPI.dispatch(setIsLoading(true));

    try {
      const { data } = await instance.get('/transactions');
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'İşlemler yüklenirken hata oluştu.'
      );
    } finally {
      thunkAPI.dispatch(setIsLoading(false));
    }
  }
);

/* ============================================================
2. YENİ İŞLEM EKLE
============================================================ */
export const addTransaction = createAsyncThunk(
  'finance/addTransaction',
  async (transactionData, thunkAPI) => {
    const token = checkToken(thunkAPI);
    if (token?.payload === "Token bulunamadı") return token;

    thunkAPI.dispatch(setIsLoading(true));

    try {
      const { data } = await instance.post('/transactions', transactionData);
      return data;
    } catch (error) {
     // 🛑 KRİTİK DÜZELTME: API'den dönen hata dizisini kontrol et
        const apiResponseData = error.response?.data;
        
        let errorMessage;

        if (apiResponseData && Array.isArray(apiResponseData.message)) {
            // Eğer hata bir dizi halinde geldiyse (Validasyon hatası: ['UUID hatası'])
            errorMessage = apiResponseData.message.join(' / ');
        } else if (apiResponseData?.message) {
            // Tek bir mesaj dizisi geldiyse
            errorMessage = apiResponseData.message;
        } else {
            // Genel hata
            errorMessage = 'İşlem eklenirken bilinmeyen bir hata oluştu.';
        }
        
        // Thunk'ı hata mesajıyla reddet
        return thunkAPI.rejectWithValue(errorMessage);
        
    } finally {
      thunkAPI.dispatch(setIsLoading(false));
    }
  }
);
/* ============================================================
3. İŞLEM SİL
============================================================ */
export const deleteTransaction = createAsyncThunk(
  'finance/deleteTransaction',
  async (transactionId, thunkAPI) => {
    const token = checkToken(thunkAPI);
    if (token?.payload === "Token bulunamadı") return token;

    thunkAPI.dispatch(setIsLoading(true));

    try {
      await instance.delete(`/transactions/${transactionId}`);
      return transactionId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Silme işleminde hata oluştu.'
      );
    } finally {
      thunkAPI.dispatch(setIsLoading(false));
    }
  }
);

/* ============================================================
4. İŞLEM GÜNCELLE
============================================================ */
export const editTransaction = createAsyncThunk(
  'finance/editTransaction',
  async ({ transactionId, updatedData }, thunkAPI) => {
    const token = checkToken(thunkAPI);
    if (token?.payload === "Token bulunamadı") return token;

    thunkAPI.dispatch(setIsLoading(true));

    try {
      const { data } = await instance.patch(`/transactions/${transactionId}`, updatedData);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Güncelleme sırasında hata oluştu.'
      );
    } finally {
      thunkAPI.dispatch(setIsLoading(false));
    }
  }
);

/* ============================================================
5. TÜM KATEGORİLERİ GETİR
============================================================ */
export const fetchCategories = createAsyncThunk(
  'finance/fetchCategories',
  async (_, thunkAPI) => {
    const token = checkToken(thunkAPI);
    if (token?.payload === "Token bulunamadı") return token;

    try {
      const { data } = await instance.get('/transaction-categories');

      if (!Array.isArray(data) || data.length === 0) {
        return thunkAPI.rejectWithValue('Kategori listesi boş döndü.');
      }

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Kategori listesi yüklenemedi.'
      );
    }
  }
);
