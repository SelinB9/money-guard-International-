import React from 'react';
import styles from '../LoginForm/LoginForm.module.css';
import { Link } from 'react-router-dom';
// Form Yönetimi için importlar
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// Redux bağlantısı için gerekli kancalar
import { useDispatch, useSelector } from 'react-redux';
import {useEffect} from 'react'

import logo from '../../../assets/Images/logo (1).png'; //logo resmi içe aktarılıyor
import mailIcon from '../../../assets/icons/mailIcon.png';
import lockIcon from '../../../assets/icons/lockIcon.png';
import userIcon from '../../../assets/icons/userIcon.png';

// Doğrulama şemasını import et
import registerValidationSchema from '../../../validation/RegisterValidation';
// Redux Thunk'ı import et
import { register } from '../../../redux/auth/authThunks';
import { clearError } from '../../../redux/auth/authSlice';

function RegisterForm() {
    //Redux Dispatch'i tanımı
    const dispatch = useDispatch();

    //Redux tan durumları al
    const authError = useSelector(state => state.auth.error);
    const isRefreshing = useSelector(state => state.auth.isRefreshing);

    //1.React Hook form kurulumu
    const {
        register:registerRHF, //İsim çakışmasını önlemek için 'register' adını değiştirdik
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(registerValidationSchema),
    });
     
    // SAYFA YENİLENDİĞİNDE HATAYI TEMİZLEME LOGİĞİ
    useEffect(() => {
        // Bileşen yüklendiğinde eski hatayı temizle
        dispatch(clearError());
        
        // Opsiyonel: Bileşen ekrandan kaldırılırsa (unmount) da temizle
        return () => {
             dispatch(clearError());
        };
    }, [dispatch]);


    //2.Form gönderim işlemi (REDUX THUNK I  DİSPATCH EDER.)
    const onSubmit = (data) => {
       // Form verilerini Redux Thunk'a gönder
        dispatch(register(data)); // <-- GÜNCELLENDİ: register thunk'ı çağrıldı
    };



    return (
        <form onSubmit={handleSubmit(onSubmit)}  className={styles.formlogin}>

            {/* 1. Logo bölümü */}
            <div className={styles.logoArea}>
            <img src={logo} alt="money Guard Logo" className={styles.logo} />
            </div>

            <div className={styles.loginArea}>
                {/* name Input Alanı */}
                <div className={styles.inputGroup}>
                    <img src={userIcon} alt="User Icon" className={styles.icon} />
                    <input
                        type="text"
                        placeholder="Name"
                        className={styles.inputField}
                        {...registerRHF('name')} // React Hook Form'a kaydet
                    />
                </div>
                {/* Hata Mesajı */}
                {errors.name && <p className={styles.errorText}>{errors.name.message}</p>}

            {/* E-mail Input Alanı */}
                <div className={styles.inputGroup}>
                    <img src={mailIcon} alt="Mail Icon" className={styles.icon} />
                    <input
                        type="email" 
                        placeholder="E-mail"
                        className={styles.inputField}
                        {...registerRHF('email')} // React Hook Form'a kaydet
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
                        {...registerRHF('password')} // React Hook Form'a kaydet
                    />
                </div>
                {/* Hata Mesajı */}
                {errors.password && <p className={styles.errorText}>{errors.password.message}</p>}

                 {/* Şifre confirm Input Alanı */}
                <div className={styles.inputGroup}>
                    <img src={lockIcon} alt="Lock Icon" className={styles.icon} />
                    <input
                        type="password"
                        placeholder="Şifre-Confirm"
                        className={styles.inputField}
                        {...registerRHF('confirmPassword')} // React Hook Form'a kaydet
                    />
                </div>
                {/* Hata Mesajı */}
                {errors.confirmPassword && <p className={styles.errorText}>{errors.confirmPassword.message}</p>}

                {/* API Hata Mesajı (örn: Bu kullanıcı zaten kayıtlı) */}
                {authError && <p className={styles.errorText}>{authError}</p>}

            {/* REGİSTER Butonu (Submit tipi) */}
                <button type="submit" className={styles.loginButton}   // <-- YENİ: Yükleme sırasında butonu devre dışı bırak>
                > REGISTER
                  {/*  {!isRefreshing ? 'KAYIT YAPILIYOR...' : 'REGISTER'}  <-- YENİ */}
                </button>
                
                {/* LOG IN Butonu (Link olarak Router'ı kullanmalı) */}
                <Link to="/login" className={styles.registerLink}>
                 LOG IN
                </Link>
           
            </div>
        </form>
  );
}
export default RegisterForm;