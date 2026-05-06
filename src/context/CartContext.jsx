import { createContext, useState } from "react";
import { useSearchParams } from "react-router-dom";


export const CartContext = createContext();


export const CartProvider = ({children})=>{
  
    const[cartCount, setCartCount] = useState(0)

    return(
        <CartContext.Provider value={{cartCount, setCartCount}}>
            {children}
        </CartContext.Provider>
    )
}