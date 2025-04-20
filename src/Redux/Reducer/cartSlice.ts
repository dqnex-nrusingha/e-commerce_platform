import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: CartState = {
    success: false,
    cart: null,
    loading: true,
};

// Create Slice
const cartSlice = createSlice({
    name: "cartSlice",
    initialState,
    reducers: {
        addToCartAction:(state,action:PayloadAction<CartData | null>)=>{
            state.cart = action.payload;
            state.loading = false;
            state.success = true;
        },
        setCartLording:(state,action:PayloadAction<boolean>)=>{
            state.loading = action.payload;
        }
    },
});

// Export actions & reducer
export const {addToCartAction,setCartLording} = cartSlice.actions;
export default cartSlice;
