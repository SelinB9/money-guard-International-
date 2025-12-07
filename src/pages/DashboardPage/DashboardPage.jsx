import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
// import { fetchAllTransactions } from '../../redux/finance/financeThunks'; // İşlemleri çekmek için
// import { fetchCategories } from '../../redux/finance/financeThunks'; // Kategorileri çekmek için

// Layout Bileşenleri
import MainLayout from '../../components/layout/MainLayout';

// Dashboard Sekmeleri (Tabs)
import HomeTab from '../../components/dashboard/HomeTab/HomeTab';        // İşlem Listesi ve Bakiye
import StatisticsTab from '../../components/statistics/StatisticsTab/StatisticsTab';  // İstatistikler
import CurrencyTab from '../../components/currency/CurrencyTab';        // Kur Bilgileri

// Eylem Bileşenleri
import ButtonAddTransactions from '../../components/dashboard/ButtonAddTransaction'; // Artı Butonu
// import styles from './DashboardPage.module.css'; // Stil dosyası

const DashboardPage = () => {
  const dispatch = useDispatch();
  
  // ⚠️ Buradaki user kontrolü artık App.jsx veya PrivateRoute içinde yapılmalı.
  // Burada sadece genel yüklenme durumunu kontrol edebiliriz.
  // const isLoading = useSelector(state => state.global.isLoading); 

  // İlk yüklendiğinde finansal verileri çek
  useEffect(() => {
    // dispatch(fetchCategories()); // Kategori listesini çek
    // dispatch(fetchAllTransactions()); // İşlem listesini ve bakiyeyi çek
  }, [dispatch]);

  // Dashboard Page, MainLayout'ı sarmalamalı ve Route'ları içermelidir.
  // MainLayout'un içinde Navbar ve Sidebar bulunur.
  return (
    // MainLayout, Dashboard'un genel düzenini (Navbar/Sidebar) sağlar
    <MainLayout>
        {/* Dashboard'daki ana sekmeler (Outlet içinde render edilecek) */}
        <Routes>
            {/* Varsayılan olarak /home rota HomeTab'e gitmelidir */}
            <Route path="/home" element={<HomeTab />} /> 
            
            <Route path="/statistics" element={<StatisticsTab />} />
            
            {/* Mobil için CurrencyTab. Tablet/Desktop'ta Sidebar içinde Currency bileşeni kullanılır. */}
            <Route path="/currency" element={<CurrencyTab />} /> 
            
            {/* Geçerli bir sekme yolu yoksa /home'a yönlendir */}
            <Route path="/" element={<HomeTab />} /> 
        </Routes>
        
        {/*
          Buton, Dashboard sayfasında her zaman sağ altta sabit kalmalıdır. 
          Modal ise Redux state'ine bağlı olarak MainLayout'un içinde (Portal ile) görünmelidir.
        */}
        <ButtonAddTransactions /> 

    </MainLayout>
  );
};
export default DashboardPage;