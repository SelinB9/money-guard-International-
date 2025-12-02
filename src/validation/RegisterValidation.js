import * as yup from 'yup';

//Yup ile register formunun doğrulama şeması
const registerValidationSchema = yup.object().shape({
    name: yup
        .string()
        .min(2, 'İsim en az 2 karakter olmalıdır.')
        .max(50, 'İsim 50 karakterden uzun olamaz.')
        .required('İsim zorunludur.'),
    email: yup
        .string()
        .email('Geçerli bir e-posta adresi giriniz.')
        .required('E-posta zorunludur.'),
    password:yup
        .string()
        .min(6, 'Şifre en az 6 karakter olmalıdır.')
        .required('Şifre zorunludur.'), 
    confirmPassword: yup
        .string()
        .oneOf([yup.ref('password'), null], 'Şifreler eşleşmelidir.')
        .required('Şifre onayı zorunludur.'), 
});

export default registerValidationSchema;