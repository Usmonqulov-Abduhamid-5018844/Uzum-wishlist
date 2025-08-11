import { configureStore } from '@reduxjs/toolkit'
import  wishlist from './product/wishlistSlice'
import cart from './product/cartSlike'

export const store = configureStore({
    
  reducer: {
    wishlist,
    cart,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch