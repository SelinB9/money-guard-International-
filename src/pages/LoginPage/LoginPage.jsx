import React from 'react';
import styles from './LoginPage.module.css';


import LoginForm from '../../components/auth/LoginForm/LoginForm';

function LoginPage() {
    return (
        <div className={styles.loginPage}>
            {/* Arka plan görselini kaldırdık, CSS sınıfı ile uygulayacağız */}
            <div className={styles.backgroundLayer}></div>
            
            <section className={styles.loginFormSection}>
                <LoginForm/>
            </section>
            
</div>
    )

}
export default LoginPage;