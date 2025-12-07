import React from 'react';
import styles from './Navbar.module.css';
import { useSelector, useDispatch } from 'react-redux'; // Redux Hook'ları import edildi
// Redux importları (Selector ve Logout action/thunk)
import { selectUserEmail } from '../../../redux/auth/authSelectors'; // varsayalım authSelectors.js'te bu var
import { openLogoutModal } from '../../../redux/global/globalSlice'; // varsayalım globalSlice'ta openModal var
// import { logOut } from '../../../redux/auth/authThunks'; // Modal sonrası çağrılacak

import logo from '../../../assets/Images/logo (1).png'; 
import logoutIcon from '../../../assets/icons/exit 1.png';


function Navbar() { 
    const dispatch = useDispatch();
    // 1. Redux'tan dinamik veriyi çek
    const userEmail = useSelector(selectUserEmail); // 'user@example.com'
    
    // E-postanın '@' öncesi kısmını kullanıcı adı olarak ayarla
    const userName = userEmail ? userEmail.split('@')[0] : 'Misafir'; 


    const handleLogoutClick = () => {
        // İster: Tıklanınca çıkış modalı açılmalı (LOGOUT_CONFIRM)
        // Logout Modal'ı, MainLayout'ta render edilen LogoutModal bileşenini yönetecek.
        dispatch(openLogoutModal({ type: 'LOGOUT_CONFIRM' })); 
        // dispatch(logOut()); // Çıkış modalı onaylandıktan sonra çağrılacak.
    }

    return (
        <nav className={styles.navbar}>
            {/* 1. Logo bölümü */}
            <img src={logo} alt="money Guard Logo" className={styles.logo} />
            
            {/* 2. Kullanıcı Bilgisi ve Çıkış Butonu */}
            <div className={styles.userInfo}>
                {/* DİNAMİK KULLANICI ADI */}
                <span className={styles.userName}>{userName}</span>
                
                {/* Çıkış Butonu (Modali Açmak İçin) */}
                <span className={styles.logoutButton} onClick={handleLogoutClick}>
                    <img src={logoutIcon} alt="Logout" className={styles.logoutIcon} />
                    Exit
                </span>
            </div>
        </nav>
    );
}
export default Navbar;