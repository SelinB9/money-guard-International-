import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ModalBackdrop from '../ModalBackdrop'; // Modalın sarmalayıcısını import et
import styles from './LogoutModal.module.css'; // Stil dosyası

// Redux Action ve Thunks
import { closeLogoutModal } from '../../../redux/global/globalSlice'; 
import { logOut } from '../../../redux/auth/authThunks'; 
import logo from '../../../assets/Images/logo (1).png';


function LogoutModal() {
    const dispatch = useDispatch();
    
    // Global slice'tan modalın açık/kapalı durumunu çekiyoruz (Varsayım)
    const isLogoutModalOpen = useSelector(state => state.global.isLogoutModalOpen); 
    const isLoading = useSelector(state => state.global.isLoading); // Yüklenme durumunu buton için çek

    if (!isLogoutModalOpen) {
        return null;
    }
    
    // Onaylandığında çıkış işlemini başlat
    const handleLogoutConfirm = () => {
        // Redux'a logOut thunk'ını dispatch et
        dispatch(logOut()); 
        
        // Modal, logOut.fulfilled durumunda otomatik kapanacaktır (Yine de kapatma action'ını çağırabiliriz)
        dispatch(closeLogoutModal()); 
    };
    
    // Modal Backdrop'a tıklandığında veya ESC'ye basıldığında kapatma
    const handleClose = () => {
        dispatch(closeLogoutModal());
    };

    return (
        <ModalBackdrop onClose={handleClose}>
            <div className={styles.modalBody}>
                <img src={logo} className={styles.logoLogout } />
                <p>Are you sure you want to log out ?</p>
                
                <div className={styles.buttonGroup}>
                    {/* LOG OUT Butonu */}
                    <button 
                        onClick={handleLogoutConfirm} 
                        className={styles.logoutButton}
                        disabled={isLoading} // Yükleme sırasında devre dışı bırak
                    >
                        {isLoading ? 'Çıkış Yapılıyor...' : 'LOG OUT'}
                    </button>
                    
                    {/* İPTAL Butonu */}
                    <button 
                        onClick={handleClose} 
                        className={styles.cancelButton}
                        disabled={isLoading}
                    >
                       CANCEL
                    </button>
                </div>
            </div>
        </ModalBackdrop>
    );
}
export default LogoutModal;