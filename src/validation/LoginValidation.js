// src/validation/LoginValidation.js
import * as yup from 'yup';

// Yup ile giriş formunun doğrulama şeması
const loginValidationSchema = yup.object().shape({
    email: yup
        .string()
        .email('Geçerli bir e-posta adresi giriniz.')
        .required('E-posta zorunludur.'),
        
    password: yup
        .string()
        .min(6, 'Şifre en az 6 karakter olmalıdır.')
        .required('Şifre zorunludur.'),
});

export default loginValidationSchema;