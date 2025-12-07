// Redux state'inize erişim sağlayan fonksiyonlar (Selectors)

// Kullanıcının oturum açıp açmadığını kontrol eder
export const selectIsLoggedIn = state => state.auth.isLoggedIn;

// Kullanıcının yenilenme (refresh) sürecinde olup olmadığını kontrol eder (App.jsx için)
// Not: isRefreshing'i authSlice'ta tutmaya devam ediyorsanız kullanın.
export const selectIsRefreshing = state => state.auth.isRefreshing; 

// Kullanıcının e-posta adresini döndürür (Navbar için)
export const selectUserEmail = state => state.auth.user.email; 

// Token'ı döndürür (Interceptors kullanıyorsanız doğrudan kullanmanıza gerek kalmaz)
export const selectToken = state => state.auth.token;