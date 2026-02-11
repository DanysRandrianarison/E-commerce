import axiosInstance from "@/axios.instance";
import type { Inventory } from "@/types/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface InventoryState {
    inventory: Inventory[],
    error: string | null,
    loading: boolean
}

const initial_state:InventoryState = {
     inventory: [],
     error:null,
     loading:false
}

export const fetchInventory = createAsyncThunk('inventory/getInventory', async (_, thunkAPI)=> {
       try {
        const response = await axiosInstance.get<Inventory[]>('inventory/')
        return response.data
       }
       catch(err:any){
        return thunkAPI.rejectWithValue(err.message)
       }
})

const inventorySlace = createSlice({
    name:'inventory',
    initialState:initial_state,
    reducers: {},
    extraReducers(builder){
        builder
        .addCase(fetchInventory.pending, (state)=> {
            state.error = null,
            state.loading = true
        })
        .addCase(fetchInventory.fulfilled, (state, action)=> {
            state.loading = false,
            state.inventory = action.payload as Inventory[]
        })
        .addCase(fetchInventory.rejected, (state,action)=> {
            state.loading = false,
            state.error = action.payload as string
        })
    }
})

export default inventorySlace.reducer