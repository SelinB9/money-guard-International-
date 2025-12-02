import { createSlice } from '@reduxjs/toolkit';

const currencySlice = createSlice({
    name: 'currency',
    initialState: {
        rates: {},//USE/EUR kurları buraya gelicek
        isLoading: false,
        error: null,
    },
    reducers: {}, //Redux Store'daki kur verilerini (rates) değiştirecek kuralları barındırır.
});
export default currencySlice.reducer;