import * as yup from 'yup';

const TransactionValidationSchema = yup.object().shape({
    type: yup.string().oneOf(['income', 'expense']).required(),
    amount: yup
        .number()
        .positive('Amount must be positive')
        .required('Amount is required'),
    date: yup.date().required('Date is required'),
    categoryId: yup.string().when('type', {
        is: 'expense',
        then: (schema) => schema.uuid('Invalid category').required('Category is required'),
        otherwise: (schema) => schema.notRequired(),
    }),
    comment: yup.string().max(200, 'Comment too long'),
});

export default TransactionValidationSchema;