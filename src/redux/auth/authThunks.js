import { createAsyncThunk } from '@reduxjs/toolkit';
import instance from '../../utils/api';

// REGISTER (SIGN-UP)
export const register = createAsyncThunk(
  'auth/signup',
  async (credentials, thunkAPI) => {
    try {
      // name'i username olarak yeniden adlandırıyoruz ve confirmPassword'u kaldırıyoruz.
      const { name, email, password,confirmPassword } = credentials;
      const apiData = { 
          username: name, // Backend'in beklediği 'username' alanına formdaki 'name' alanını atıyoruz
          email, 
        password,
          confirmPassword
      };

      const res = await instance.post('/auth/sign-up', apiData);

      // KRİTİK DÜZELTME: 204 No Content geldiğinde (res.data boşsa) sadece success: true döndür.
      if (!res.data || Object.keys(res.data).length === 0) {
          return { success: true }; 
      }

      // 200 OK veya 201 Created gelirse normal akışı takip et
      localStorage.setItem('authToken', res.data.token);
      return res.data;
      
    } catch (error) {
      if (error.response) {
        const serverMessage = error.response.data.message;

        // 409 Conflict (Kayıtlı e-posta)
        if (error.response.status === 409) {
          return thunkAPI.rejectWithValue('Bu e-posta adresi zaten kayıtlıdır. Lütfen farklı bir e-posta kullanın.');
        }
        
        // Diğer hatalar
        return thunkAPI.rejectWithValue(serverMessage || 'Kayıt başarısız oldu.');
      }
      return thunkAPI.rejectWithValue(error.message || 'Kayıt başarısız oldu.');
    }
  }
);

// LOGIN (SIGN-IN)
export const logIn = createAsyncThunk(
  'auth/login',
  async (credentials, thunkAPI) => {
    try {
      const res = await instance.post('/auth/sign-in', credentials);
      localStorage.setItem('authToken', res.data.token);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Giriş başarısız oldu.'
      );
    }
  }
);

// LOGOUT (DELETE SIGN-OUT)
export const logOut = createAsyncThunk(
  'auth/logout',
  async (_, thunkAPI) => {
    try {
      await instance.delete('/auth/sign-out');
      localStorage.removeItem('authToken');
      return;
    } catch (error) {
      localStorage.removeItem('authToken');
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Çıkış başarısız oldu.'
      );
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
      localStorage.removeItem('authToken');
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Oturum yenilenemedi.'
      );
    }
  }
);