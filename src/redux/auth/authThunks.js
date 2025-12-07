import { createAsyncThunk } from '@reduxjs/toolkit';
import instance from '../../utils/api';
import { setIsLoading } from '../global/globalSlice';

// REGISTER (SIGN-UP)
export const register = createAsyncThunk(
 'auth/signup',
 async (credentials, thunkAPI) => {
 thunkAPI.dispatch(setIsLoading(true)); 
try {
 // ... (API Data Hazırlığı) ...
 const res = await instance.post('/auth/sign-up', apiData);
 return res.data;

 } catch (error) {
// ... (Hata Yönetimi) ...
 return thunkAPI.rejectWithValue(error.response?.data?.message || 'Kayıt başarısız oldu.');
 } finally {
 // ➡️ KRİTİK EKLEME: Loader'ı kapat
thunkAPI.dispatch(setIsLoading(false)); 
 }
 }
);
// LOGIN (SIGN-IN)
export const logIn = createAsyncThunk(
 'auth/login',
 async (credentials, thunkAPI) => {
 thunkAPI.dispatch(setIsLoading(true)); // ➡️ Loader Başlat
 try {
 const res = await instance.post('/auth/sign-in', credentials);
 //  KRİTİK HATA: BU SATIR KALDIRILMALI (Redux Persist yönetecek)
// localStorage.setItem('authToken', res.data.token); 
return res.data;
 } catch (error) {
 return thunkAPI.rejectWithValue(
 error.response?.data?.message || 'Giriş başarısız oldu.'
 );
 } finally {
 // ➡️ KRİTİK EKLEME: Loader'ı kapat
 thunkAPI.dispatch(setIsLoading(false)); 
 }
 }
);

// LOGOUT (DELETE SIGN-OUT) - KRİTİK İSTER: Backend yanıtı ne olursa olsun, client state temizlenmeli.
export const logOut = createAsyncThunk(
    'auth/logout',
    async (_, thunkAPI) => {
        const state = thunkAPI.getState();
        const token = state.auth.token; 
        
        thunkAPI.dispatch(setIsLoading(true));
        
        // 1. TOKEN KONTROLÜ (API'ye gitmeyi engeller)
        if (!token) {
            thunkAPI.dispatch(setIsLoading(false));
            return true; // Token yoksa direk client'i temizle (fulfilled)
        }

        try {
            // 2. API CALL (Hatanın oluştuğu satır)
            await instance.delete('/auth/sign-out'); 
            return true; // Başarılı client temizliği
        } catch (error) {
            // 3. API HATASINDA BİLE CLIENT'I TEMİZLE (KRİTİK İSTER)
            thunkAPI.rejectWithValue(error.response?.data?.message || 'Çıkış sırasında hata oluştu.');
            return true; // ⬅️ Hata oluşsa bile fulfilled'ı zorla
        } finally {
            thunkAPI.dispatch(setIsLoading(false));
        }
    }
);

// REFRESH USER
export const refreshUser = createAsyncThunk(
  'auth/refresh',
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.token;

    if (!token) {
      return thunkAPI.rejectWithValue('Token bulunamadı.');
    }

    try {
      const res = await instance.get('/users/current');
      return res.data;
      
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Oturum yenilenemedi.'
      );
    }
  }
);