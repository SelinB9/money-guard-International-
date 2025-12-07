import {  Routes, Route,Navigate } from "react-router-dom"; /*bu 4 eleman react-router-dom kütüphanesinin temelini oluşturur.*/
import { useSelector } from "react-redux";

//sayfa bileşenleri
import DashboardPage from "./pages/DashboardPage/DashboardPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import ModalAddTransaction from "./components/modals/ModalAddTransaction/ModalAddTransaction"; // Modal'ı buraya import ediyoruz!

//layout bileşeni
import MainLayout from "./components/layout/MainLayout";

function App() {
 // ⚠️ KRİTİK DÜZELTME: Token durumunu Redux'tan çekmeliyiz.
     const isAuthenticated = useSelector(state => state.auth.isLoggedIn);
    //const isAuthenticated = true;//token'ı redux veya localstorage'den alacak bir yer tutucu. geliştirme için true varsaydık şimdilik
   
    // Özel Rota Sarmalayıcı (PrivateRoute mantığını geçici olarak burada uygulayalım)
    const PrivateRoute = ({ children }) => {
        return isAuthenticated ? children : <Navigate to="/login" />;
    };
    
    // Genel Rota Sarmalayıcı (PublicRoute mantığını geçici olarak burada uygulayalım)
    const PublicRoute = ({ children }) => {
        return isAuthenticated ? <Navigate to="/home" /> : children;
    };
    return (
    <>
            <Routes>
                {/* 1. PUBLIC ROTLAR (Giriş Yapmışsa Yönlendir) */}
                <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
                <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
                
                {/* 2. PRIVATE ROTLAR (Giriş Yapmamışsa Yönlendir) */}
                {/* DashboardPage, MainLayout'u kendi içinde sarmalayıp iç rotaları yönetmelidir. */}
                <Route path="/*" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
                
                {/* Ana Rotayı Dashboard'a yönlendir */}
                <Route path="/" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
                
                {/* YANLIŞ ROTA 404 SAYFASI */}
                <Route path="*" element={<h1>404 | Sayfa Bulunamadı</h1>} />
            </Routes>
            
            {/* KRİTİK: MODAL BURAYA AİTTİR! Tüm uygulamanın üstünde görünür. */}
            <ModalAddTransaction /> 
        </>
    );
}
export default App;