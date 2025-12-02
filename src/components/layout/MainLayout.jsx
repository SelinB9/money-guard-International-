import React from 'react';
import { Outlet } from "react-router-dom";
import Navbar from './Navbar/Navbar';
import Sidebar from './Sidebar/Sidebar';
import styles from './MainLayout.module.css';
import ModalAddTransaction from '../modals/ModalAddTransaction/ModalAddTransaction'; // Yeni modalı import ediyoruz



function MainLayout() {
    return (
        <div className={styles.container}>
            <Navbar />

            <div className={styles.dashboardWrapper}>
                <div className={styles.sidebarContent}>
                <Sidebar />
                <main className={styles.dashboardContent}>
                <Outlet />  <ModalAddTransaction/>
             </main>
            </div>
            </div>
            </div>

    );

}

//  Kritik sorun, bileşenlerin ekrandaki yerleşimi (Layout)
//  ve ana içerik gösterimi (Outlet) ile ilgilidir.sayfa içeriği outlet sayesinde ekranda görünür
//! neden div tagi yerine main kullandık?
//div anlamı: burası bir bölmedir  (nonsemantik)  main anlamı:burası sayfanın en önemli benzersiz içeriğidir (semantik html5)
export default MainLayout;



