import React from 'react';
import styles from './Navbar.module.css';
import logo from '../../../assets/Images/logo (1).png'; //logo resmi içe aktarılıyor
import logoutIcon from '../../../assets/icons/exit 1.png';


function Navbar() { //Navbar bileşeni: Logo, kullanıcı bilgisi ve Çıkış butonunu içerir.

    const handleLogout = () => {
        // Çıkış işlemleri burada gerçekleştirilecek (örneğin, token silme, yönlendirme vb.)
        console.log("Çıkış yapıldı");
    }

    return (
        <nav className={styles.navbar}>
            {/* 1. Logo bölümü */}
            <img src={logo} alt="money Guard Logo" className={styles.logo} />
            
            {/* 2. Kullanıcı Bilgisi ve Çıkış Butonu */}
            <div className={styles.userInfo}>
                <span className={styles.userName}>Name</span>
                <span className={styles.logoutButton} onClick={handleLogout}>
                    <img src={logoutIcon} alt="Logout" className={styles.logoutIcon} />
                    Exit</span>
            </div>
            </nav>
    );
}
export default Navbar;