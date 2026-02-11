import { configureStore } from "@reduxjs/toolkit";
import inventorySlice from '@/slices/inventory.slice'
import productSlice from '@/slices/product.slice'


export const store = configureStore({
    reducer: {
        inventory: inventorySlice,
        product: productSlice
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch