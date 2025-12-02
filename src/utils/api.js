import axios from 'axios';
import { API_BASE_URL } from '../config';

// Axios örneğini Base URL (kendi backend'iniz) ile oluşturuyoruz
const instance = axios.create({
  baseURL: API_BASE_URL, 
  // Token'ı localStorage'da sakladığımız için 'withCredentials: true' kaldırılmıştır.
});

// REQUEST INTERCEPTOR: Her giden yetkili isteğe Authorization token'ını ekler.
instance.interceptors.request.use(config => {
  // Token'ı localStorage'dan alıyoruz
  const token = localStorage.getItem('authToken'); 
  
  if (token) {
    // Backend'e göndermek üzere "Bearer [Token]" formatında eklenir
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
    return Promise.reject(error);
});

// RESPONSE INTERCEPTOR: Sunucudan gelen hataları işler.
instance.interceptors.response.use(response => response, error => {
    // BURADAKİ DEĞİŞİKLİK:
    // Thunk'ların spesifik HTTP durum koduna (409, 400 vb.) erişebilmesi için,
    // sadece mesaj dizesi yerine, orijinal Axios hata nesnesini fırlatıyoruz.
    // Bu sayede Thunk içinde 'error.response.status' ile kontrol yapabiliriz.
    
    // Eğer 'error.response' yoksa, bu bir ağ hatasıdır ve dize fırlatılır.
    if (!error.response) {
        return Promise.reject('Ağ bağlantı hatası veya sunucuya erişilemiyor.');
    }
    
    // Thunk'ın yakalaması için orijinal hata nesnesi fırlatılıyor.
    return Promise.reject(error);
});

export default instance;