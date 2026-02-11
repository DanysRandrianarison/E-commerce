import axiosInstance from "@/axios.instance";
import type { Product } from "@/types/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


interface ProductState {
    products: Product[],
    loading: boolean,
    error: string | null
}

const initial_state: ProductState = {
    products: [],
    loading: false,
    error: null
}

export const fetchProduct = createAsyncThunk('products/getProduct', async (_, thunkAPI)=> {
    try {
        const response = await axiosInstance.get<Product[]>('products/')
        return response.data
    }
    catch(err:any) {
        return thunkAPI.rejectWithValue(err?.message)
    }
       
})

const ProductSlice = createSlice({
    name:'product',
    initialState:initial_state,
    reducers: {},
    extraReducers(builder){
        builder
        .addCase(fetchProduct.pending, (state)=> {
            state.loading = true,
            state.error= null
        })
        .addCase(fetchProduct.fulfilled, (state, action)=> {
            state.loading = false
            state.products = action.payload as Product[]
        })
        .addCase(fetchProduct.rejected, (state, action)=> {
            state.loading = false,
            state.error = action.payload as string
        })
    }
})


export default ProductSlice.reducer