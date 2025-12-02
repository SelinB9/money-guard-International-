import {  Routes, Route,Navigate } from "react-router-dom"; /*bu 4 eleman react-router-dom kütüphanesinin temelini oluşturur.*/

//sayfa bileşenleri
import DashboardPage from "./pages/DashboardPage/DashboardPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import ModalAddTransaction from "./components/modals/ModalAddTransaction/ModalAddTransaction"; // Modal'ı buraya import ediyoruz!

//layout bileşeni
import MainLayout from "./components/layout/MainLayout";

function App() {

    const isAuthenticated = true;//token'ı redux veya localstorage'den alacak bir yer tutucu. geliştirme için true varsaydık şimdilik
   
    return (
    <>
            <Routes>
                {/* //UYGULAMA ROTALARI */}
                <Route path="/" element={isAuthenticated ? <MainLayout/> : <Navigate to="/login"/>}>
                <Route index element={ <DashboardPage />} />
                </Route>  
                
                 {/* //AUTH ROTALARI  */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
               
                  {/* //YANLIŞ ROTA 404 SAYFASI */}
                <Route path="*" element={<h1>404 | Sayfa Bulunamadı</h1>}></Route>
           
            </Routes>
         {/* KRİTİK: MODAL BURAYA AİTTİR! Tüm uygulamanın üstünde görünür. */}
            <ModalAddTransaction />
        </>
    );
}
export default App;