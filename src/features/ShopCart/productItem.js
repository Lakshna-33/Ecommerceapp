import { createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk('product/fetchProducts', async () => {
    const response = await axios.get('https://fakestoreapi.com/products');
    return response.data;
})

const productItem = createSlice({
    name: 'products',
    initialState: {
        items: [],
        status: 'idle'
    }, // 'idle' | 'loading' | 'succeeded' | 'failed'
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.status = 'loading'
        })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded',
                    state.items = action.payload
            })

            .addCase(fetchProducts.rejected, (state) => {
                state.status = 'failed'
            })
    }
})

export default productItem.reducer;
