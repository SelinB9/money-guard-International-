import React from 'react';
import styles from './LoginForm.module.css';
import { Link } from 'react-router-dom';
import logo from '../../../assets/Images/logo (1).png'; //logo resmi içe aktarılıyor
import { useEffect } from 'react';

// Form Yönetimi için importlar
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import mailIcon from '../../../assets/icons/mailIcon.png';
import lockIcon from '../../../assets/icons/lockIcon.png';

// Doğrulama şemasını import et
import loginValidationSchema from '../../../validation/LoginValidation';

// Redux bağlantısı için gerekli kancalar
import { useDispatch, useSelector } from 'react-redux';
// Redux Thunk'ı import et
import { logIn } from '../../../redux/auth/authThunks';
import { clearError } from '../../../redux/auth/authSlice';

function LoginForm() {
    // Redux Dispatch'i tanımla
    const dispatch = useDispatch();

    useEffect(() => {
        // Bileşen yüklendiğinde Redux store'daki hatayı temizle
        dispatch(clearError()); 
        // Sadece bir kez çalışması için boş dependency array kullanılır
    }, [dispatch]);

    // Redux'tan durumları al
    const authError = useSelector(state => state.auth.error); 
    const isRefreshing = useSelector(state => state.auth.isRefreshing);

    // 1. React Hook Form kurulumu
    const {
        register, //RHF register -inputları kaydetmek için
        handleSubmit, //form gönderimi yönetmek için
        formState: { errors }, //hata durumunu almak için (hook'un error için oluşturduğu bir mesaj var arka planda)
    } = useForm({
        resolver: yupResolver(loginValidationSchema),
    });

    // 2. Form gönderim işlevi (Redux Thun'ı Dispatch Eder)
    const onSubmit = (data) => {
       // Form verilerini Redux Thunk'a gönder
        dispatch(logIn(data)); // <-- GÜNCELLENDİ: logIn thunk'ı çağrıldı
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.formlogin}>

            {/* 1. Logo bölümü */}
            <div className={styles.logoArea}>
            <img src={logo} alt="money Guard Logo" className={styles.logo} />
            </div>

            <div className={styles.loginArea}>
            {/* E-mail Input Alanı */}
                <div className={styles.inputGroup}>
                    <img src={mailIcon} alt="Mail Icon" className={styles.icon} />
                    <input
                        type="email" 
                        placeholder="E-mail"
                        className={styles.inputField}
                        {...register('email')} // RHF register kullanılıyor
                    />
                </div>
                {/* Hata Mesajı */}
                {errors.email && <p className={styles.errorText}>{errors.email.message}</p>}
            
            {/* Şifre Input Alanı */}
                <div className={styles.inputGroup}>
                    <img src={lockIcon} alt="Lock Icon" className={styles.icon} />
                    <input
                        type="password"
                        placeholder="Şifre"
                        className={styles.inputField}
                        {...register('password')}
                    />
                </div>
                {/* Hata Mesajı */}
                {errors.password && <p className={styles.errorText}>{errors.password.message}</p>}

                {/* API'den gelen genel hata mesajı (örn: Yanlış parola veya e-posta) */}
                {authError && <p className={styles.errorText}>{authError}</p>} {/* <-- YENİ */}

                {/* LOG IN Butonu (Submit tipi) */}
                <button type="submit" className={styles.loginButton}disabled={isRefreshing} // <-- YENİ: Yükleme sırasında butonu devre dışı bırak
                >
                    {isRefreshing ? 'GİRİŞ YAPILIYOR...' : 'LOG IN'} {/* <-- YENİ */}
                </button>
                
                {/* REGISTER Butonu (Link olarak Router'ı kullanmalı) */}
                <Link to="/register" className={styles.registerLink}>
                    REGISTER
                </Link>
           
            </div>
        </form>
  );
}
    export default LoginForm;