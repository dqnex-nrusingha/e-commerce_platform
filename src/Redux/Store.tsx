import {configureStore} from "@reduxjs/toolkit";
import { userApi } from "./Api/userApi";
import userSlice from "./Reducer/userSlice";
import adminApi from "./Api/adminApi";
import cartSlice from "./Reducer/cartSlice";

export const store = configureStore({
    reducer:{
        [userApi.reducerPath]:userApi.reducer,
        [userSlice.reducerPath]:userSlice.reducer,
        [adminApi.reducerPath]:adminApi.reducer,
        [cartSlice.reducerPath]:cartSlice.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(userApi.middleware).concat(adminApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
