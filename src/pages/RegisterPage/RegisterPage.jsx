import React from 'react';  
import styles from './RegisterPage.module.css';

import RegisterForm from '../../components/auth/RegistrationForm/RegisterForm';
function Register() {
    return (
        
            <div className={styles.registerPage}>
            {/* Arka plan görselini kaldırdık, CSS sınıfı ile uygulayacağız */}
            <div className={styles.backgroundLayer}></div>
            
            <section className={styles.RegisterFormSection}>
                <RegisterForm/>
            </section>
        </div>
);

}
export default Register;
