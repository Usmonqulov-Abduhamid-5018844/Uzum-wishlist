import { createSlice, type  PayloadAction} from "@reduxjs/toolkit";
import type { IProduct } from "../../types";

interface wishlist {
    data: IProduct[]
}
const initialState: wishlist ={
    data: JSON.parse(localStorage.getItem("like") || "[]") || []
}

export const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        togleWishlist: (state, action: PayloadAction<IProduct>)=>{
            const dataIndex = state.data.findIndex((item)=> item.id === action.payload.id)
            if(dataIndex < 0){
                state.data.push(action.payload)
            }
            else{
                state.data.splice(dataIndex, 1)
            }
            localStorage.setItem("like", JSON.stringify(state.data))
        }
    }
})

export const {togleWishlist} = wishlistSlice.actions
export default wishlistSlice.reducer