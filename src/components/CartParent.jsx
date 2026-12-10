import React,{useState,createContext} from 'react'
import CartChild from './CartChild';

export const CartContext = createContext();
const CartParent = () => {
    const [cart,setCart] = useState([]);

    const addToCart = (product) => {
        setCart([...cart,product]);
    };

    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

  return (
    <div>
         <CartContext.Provider value={{cart,addToCart,removeFromCart,clearCart}}>
                <CartChild />
            </CartContext.Provider>
    </div>
  )
}

export default CartParent