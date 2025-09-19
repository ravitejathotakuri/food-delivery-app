import React, { useState } from "react";
import { createContext } from "react";
import { food_list } from "../../assests/assets";

export const StoreContext = createContext(null);
 const StoreContextProvider=({children})=>{
    const [cardItems,setCardItems]=useState({});
    const addToCard =(itemId)=>{
        setCardItems((prev) => {
      if (!prev[itemId]) {
        return { ...prev, [itemId]: 1 };
      }
      return { ...prev, [itemId]: prev[itemId] + 1 };
    });
    }
    const removeFromCard=(itemId)=>{
           setCardItems((prev) => {
      if (prev[itemId] === 1) {
        // if only 1 left → remove item completely
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }
      // decrease count by 1
      return { ...prev, [itemId]: prev[itemId] - 1 };
    });
    }
    const getTotalCartAmount=()=>{
        let totalAmount=0;
        for(const item in cardItems){
          if(cardItems[item]>0){
            let itemInfo = food_list.find((product)=>product._id===item);
            totalAmount+=itemInfo.price*cardItems[item]
          }
        }
        return totalAmount;
     }
     const ContextValue={
          food_list,
          cardItems,
          setCardItems,
          addToCard,
          removeFromCard,
          getTotalCartAmount
     }
     
    
    return(
        <StoreContext.Provider value={ContextValue}>
            {children}
        </StoreContext.Provider>
    )
 }
 export default StoreContextProvider;