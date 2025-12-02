import { createSlice } from '@reduxjs/toolkit';
import { register, logIn, logOut, refreshUser } from './authThunks';


const initialState = {
    user: { username: null, email: null }, 
    token: null,
    isLoggedIn: false,
    isRefreshing: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
      },
    },
    extraReducers: (builder) => {
        builder

      /* --- REGISTER İşlemi (Başarılı: fulfilled) --- */
      .addCase(register.fulfilled, (state, action) => {
          state.isRefreshing = false;
          state.error = null;
          
          // Eğer sadece { success: true } döndüyse (204 No Content), sadece durumu temizle.
          if (action.payload.success) {
              // Kayıt başarılı, kullanıcıyı logIn sayfasına yönlendirme sinyali buradan verilebilir.
              return; 
          }
          
          // Eğer token ve kullanıcı bilgisi döndüyse (200/201), oturumu başlat
          const userData = action.payload.user || action.payload; 
          state.user = { 
              username: userData.username || userData.name, 
              email: userData.email 
          }; 
          state.token = action.payload.token;
          state.isLoggedIn = true;
      })

      /* --- LOGIN İşlemi (Başarılı: fulfilled) --- */
      .addCase(logIn.fulfilled, (state, action) => {
        const userData = action.payload.user || action.payload;
        state.user = { 
            username: userData.username || userData.name, 
            email: userData.email 
        }; 
        state.token = action.payload.token;
        state.isLoggedIn = true;
        state.isRefreshing = false;
        state.error = null;
      })

      /* --- LOGOUT İşlemi (Başarılı: fulfilled) --- */
      .addCase(logOut.fulfilled, (state) => {
        state.user = { username: null, email: null }; 
        state.token = null; 
        state.isLoggedIn = false; 
        state.isRefreshing = false;
        state.error = null;
      })
        
      /* --- REFRESH USER İşlemi (Başarılı: fulfilled) --- */
      .addCase(refreshUser.fulfilled, (state, action) => {
          state.user = { 
              username: action.payload.username || action.payload.name, 
              email: action.payload.email 
          };
          state.isLoggedIn = true;
          state.isRefreshing = false;
          state.error = null;
      })
          
      /* --- PENDING ve REJECTED (Hata) Durumları İçin Ortak Yakalama --- */
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          state.isRefreshing = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          state.isRefreshing = false;
          if(action.type === refreshUser.rejected.type) {
              state.token = null;
              state.isLoggedIn = false;
          }
          state.error = action.payload; 
        }
      )
  },
});

export const { clearError } = authSlice.actions;
export const authReducer = authSlice.reducer;