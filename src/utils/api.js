import axios from 'axios';
// ⚠️ config dosyanızın yolunu kontrol edin
import { API_BASE_URL } from '../config.js'; 

// 1. Axios örneğini oluştur
const instance = axios.create({
baseURL: API_BASE_URL, 
});

// 2. Token'ı Redux Store'dan alacak Interceptor'ı kuracak fonksiyon
export const setupTokenInterceptor = (store) => {

    instance.interceptors.request.use(config => {
        // ⚠️ KRİTİK: TOKEN ARTIK REDUX STORE'DAN ÇEKİLİYOR
        const token = store.getState().auth.token; 
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }, error => {
        return Promise.reject(error);
    });

    instance.interceptors.response.use(response => response, error => {
        // 401 hatası durumunda (geçersiz token), otomatik logout'u tetikleyebiliriz
        if (error.response && error.response.status === 401) {
            // ⚠️ Logout işlemi burada tetiklenmeli (örnek: store.dispatch(logOut.fulfilled()))
        }
        
        if (!error.response) {
            return Promise.reject('Ağ bağlantı hatası veya sunucuya erişilemiyor.');
        }
        
        return Promise.reject(error);
    });
};

export default instance;